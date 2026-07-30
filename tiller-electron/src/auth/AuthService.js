//@flow
import crypto from 'crypto'
import rp from 'request-promise'
import AuthStorage from '../native/storage/AuthStorage'
import moment from 'moment'
import Config, { type AuthServiceConfig } from 'config/Config'  
import IPCCentre from "native/ipc/IPCCentre"; 

import { mixpanelIdentify } from 'analytics/mixpanel'

import { 
    getErrorString,
    recordAuthBreadCrumb, 
    unsetUserContext, 
    initialiseUserContext
} from 'analytics/sentry'

/* 
    This class handles all of the auth flows for the app (supports Passowrdless with Authcode Grant PKCE)
    See: //https://auth0.com/docs/api-auth/tutorials/authorization-code-grant-pkce
    
    1. requestAuthCode:
        Starts the auth process and constructs a url where a user can enter their email address for password less flow auth

    2. authenticateWithAuthCodeFromCallbackUrl:
        after entering the verification code the user receives in their email, 
        this process parses the callback url for the auth code and uses that to reqeust access tokens from the Token Endpoint.
        we then save any access tokens, refresh tokens and id tokens to local storage

    3. getStoredAccessToken:
        call this whenever we want to use an access token to do something on the Tiller API. 
        Also checks if we need to refresh the token

    4. getNewAccessTokenWithRefreshToken:
        Tries to request a new access token using a refresh token

        NOTE: To have Auth0 send refresh tokens, you need to add the offline_access scope to your configs
        and you also need to enable "Allow Offline Access" in your Auth0 API dashboard settings

    5. signOut: 
        Signs out and deletes any tokens from local storage. 
        Also revokes refresh tokens on signout.
*/
export default class AuthService {

    challengePair : { verifier: string, challenge: string }
    config: AuthServiceConfig
    authStorage: AuthStorage
    authenticationAttemptInProgress: boolean

    // Previously we checked for a signed in status by querying the keychain directly
    // This made the app unresponsive when this was being done frequently
    isSignedIn: boolean 

    constructor(config: AuthServiceConfig){
        this.config = config
        this.authStorage = new AuthStorage()
        this.authenticationAttemptInProgress = false
    }

    initialise = () : Promise<boolean> => {

        recordAuthBreadCrumb('AuthService.initialise.')

        if (env.name === 'development') {
            console.log('AuthService: development mode — skipping auth.')
            this.isSignedIn = true
            return Promise.resolve(true)
        }

        var _this = this
        //Check if we are currently signed in
        return this.authStorage.getAccessToken()
                .then(token => {
                    if(token){
                        _this.isSignedIn = true
                        console.log('AuthService: existing access token in keychain.')
                        return true
                    } else {
                        _this.isSignedIn = false
                        console.log('AuthService: no existing access token in keychain.')
                        return false
                    }
                })
    }


    /* 
        This constructs the URL for the first screen of the auth process. 
        Asking for your email address.

        Example Login URL generated: 
        https://tiller-dev.au.auth0.com/login?
            state=EK-m3YNbEtque2B-imQVoYTju7777777
            &client=7777777777zemIyx0QJa4PMHfjb6t9bq
            &protocol=oauth2
            &audience=https%3A%2F%2Flocalhost%3A8080
            &scope=openid%20email%20profile
            &response_type=code
            &code_challenge=77777777777-BaOaGJGqxnJ2EWtLJKseK4sKtPRh-R4
            &code_challenge_method=S256
            &redirect_uri=https%3A%2F%2Ftiller-dev.au.auth0.com%2Fmobile
    */
    requestAuthCode = () : string => {
        this.challengePair = this.getPKCEChallengePair()
        return this.getAuthoriseUrl(this.challengePair)
    }


    getPKCEChallengePair = () : { verifier: string, challenge: string } => {
        let verifier = AuthService.base64URLEncode(crypto.randomBytes(32));
        let challenge = AuthService.base64URLEncode(AuthService.sha256(verifier));
        return { verifier, challenge };
    }

    getAuthoriseUrl = (challengePair: { verifier: string, challenge: string }) : string => {
        return `${this.config.authorizeEndpoint}?` +
                    `audience=${this.config.audience}` +
                    `&scope=${this.config.scope}` +
                    `&response_type=code` +
                    `&client_id=${this.config.clientId}` +
                    `&code_challenge=${challengePair.challenge}` +
                    `&code_challenge_method=S256` +
                    `&redirect_uri=${this.config.redirectUri}`
    }
    
    /* *******
        
        Parse authcode from the callback url

        Once we get an auth code from the callback url 
        (this is after we:
            1. enter our email address, 
            2. get the code from our email
            3. input the verification code, 
            4. and parse the redirect callback url for the authCode)
        we use this authCode (along wiht the verifier we setup)
        to construct this post request to the token request endpoint at Auth0, 
        the response of this should contain:
            1. access token, 
            2. refresh token
            3  id token
            4. token expiry
    */
   authenticateWithAuthCodeFromCallbackUrl = (callbackUrl: string) : Promise<any> => {

        // Note: For some reason, this callback gets called multiple times
        // We use this boolean guard here to prevent any other authentication attempts
        // while one is in progress
        
        if(!this.authenticationAttemptInProgress){

            this.authenticationAttemptInProgress = true

            recordAuthBreadCrumb('AuthService.authenticateWithAuthCodeFromCallbackUrl.')
        
            var _this = this
            return this.requestAccessCodeAfterCallback(callbackUrl)
                    .then(function(response) {
                        return _this.saveTokenEndpointResponse(JSON.parse(response))
                    })
                    .then(success => {
                        if(success){

                            // also indicate that we are now signed in
                            _this.isSignedIn = true
                            recordAuthBreadCrumb('Successfully signed in! Access and Refresh tokens saved from auth0.')
                            return _this.getUserInfo()
                        } else {
                            recordAuthBreadCrumb('AuthService.authenticateWithAuthCodeFromCallbackUrl: Saving the token endpoint response failed.')
                            return Promise.reject('Saving the token endpoint response failed.')
                        }
                    })
                    .then(userInfoResponseObj => {
                        if(Config.getLogSensitiveFlag()){
                            console.log("Setting Sentry user context:")
                            console.log(userInfoResponseObj.sub)
                        }
    
                        //set user context for menu
                        initialiseUserContext(
                            userInfoResponseObj.sub,  //auth0 user id
                            userInfoResponseObj.email //email address
                        )

                        console.log("Auth0 Userinfo response object:")
                        console.log(userInfoResponseObj)

                        mixpanelIdentify(userInfoResponseObj.sub, userInfoResponseObj.email)

                        // indicate authentication process completed
                        _this.authenticationAttemptInProgress = false

                        return userInfoResponseObj.sub
                    })
                    .catch(err => {

                        // If we encounter an error, still indicate authentication process completed
                        _this.authenticationAttemptInProgress = false
                                    
                        return Promise.reject(AuthService.formatErrorMessage('Authentication with Authcode.', err))
                    })
        } else {
            recordAuthBreadCrumb('Authentication attempt is in progress.')
            return Promise.reject('Authentication attempt is in progress.')
        }
    }

    getTokenPostRequest = (authCode: string, verifier: string) => {
        return { 
            method: 'POST',
            url: this.config.tokenEndpoint,
            headers: { 'content-type': 'application/json' },
            body: `{"grant_type":"authorization_code",
              "client_id": "${this.config.clientId}",
              "code_verifier": "${verifier}",
              "code": "${authCode}",
              "redirect_uri":"${this.config.redirectUri}"
            }`
          };
    }

    requestAccessCodeAfterCallback = (callbackUrl: string) : Promise<any> => {

        recordAuthBreadCrumb('AuthService.requestAccessCodeAfterCallback.')

        return new Promise((resolve, reject) => {

            if(this.isValidAccessCodeCallBackUrl(callbackUrl)) {

                let authCode = AuthService.getParameterByName('code', callbackUrl)
                
                if(authCode != null && this.challengePair){

                    recordAuthBreadCrumb("Parsed auth code in callback url.")
                    
                    let verifier = this.challengePair.verifier
                    let options = this.getTokenPostRequest(authCode, verifier)

                    if(Config.getLogSensitiveFlag()){
                        console.log("token post request options:")
                        console.log(options)
                    }
                    
                    recordAuthBreadCrumb("Requesting access token from auth0 token end point.")
                    return rp(options)
                                .then(success => {
                                    recordAuthBreadCrumb("Request Access token from auth0 token end point SUCCESS.")
                                    //NOTE: We need to call this extra resolve explicitly for some reason
                                    //not having this doesn't resolve a successful promise for this instance
                                    return resolve(success)
                                })
                                .catch(function (err) {
                                    return reject(AuthService.formatErrorMessage("Token post request.", err))
                                });
                        
                } else {
                    recordAuthBreadCrumb('Could not parse the authorization code.')
                    reject('Could not parse the authorization code.')
                }
    
            } else {
                recordAuthBreadCrumb('Access code callback url not expected.')
                reject('Access code callback url not expected.')
            }
        })   
    }

    //Example callBackURL expected (after inputting the verification code received in your email)
    //https://tiller-dev.au.auth0.com/mobile?code=77777PKZ67SJRP77
    isValidAccessCodeCallBackUrl = (callbackUrl: string) : boolean => {

        const callBackUrlDecoded = decodeURIComponent(callbackUrl)
        return callBackUrlDecoded.startsWith(this.config.redirectUri)

    }
    

    /* --- Sample response object
        {
            "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Ik1VUkRPRGcyUmpkRVJUSXdOVEpEUWtZeU1EWkNRVVUwUlRNNVFrTkdSVEZGUmtNMVJVWTRPQSJ9.eyJpc3MiOiJodHRwczovL3RpbGxlci5hdS5hdXRoMC5jb20vIiwic3ViIjoiZW1haWx8NWE4YThlYjNlZmU0ZWE3NzY2OWQwYmZmIiwiYXVkIjpbImh0dHBzOi8vbG9jYWxob3N0OjgwODAiLCJodHRwczovL3RpbGxlci5hdS5hdXRoMC5jb20vdXNlcmluZm8iXSwiaWF0IjoxNTI0NDczMjI1LCJleHAiOjE1NTUyMzE2MjUsImF6cCI6InJiaG9pQmVIaVBsUUM3Tnk2Wm9wUEdVR3k3c2wxRTJjIiwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCBvZmZsaW5lX2FjY2VzcyJ9.oo-WbMbrgj6cZPvcobiC7esQ6AJV1BfmWzqw3BRsbQJ3DqTpTewSTkUNDNBi-MndF83sLfkbyoG9AVNFYV1ojxkYJIWBfRzXbLr_8CrlZ9-Vf4KKoGT1bxwbx9S5B-KPNrjMn9RfKdV9BGlWXln8QWQntz3nZ7m20uIC7v6DeOn_GgGW_KLnOxBLLCoV8aQxxYY8053q9xkAVmjXXbuSQWqbr8WAd7SlyIAnoOQev9mWqi5LKZVZg7SEqpLxenImiVlUXh_O-4eyYuGHDh5yqpv4Zbk034uFxgc97RwM2wWKyb4nlrkZuJzcDOxnI91jhO9Z3cmNCdMhBY5WKUTFTA",
            "refresh_token": "ntrLZ6TmvHm9mGgskIhz2fvXGfGnLDX5zJUbOPcH-agry",
            "id_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Ik1VUkRPRGcyUmpkRVJUSXdOVEpEUWtZeU1EWkNRVVUwUlRNNVFrTkdSVEZGUmtNMVJVWTRPQSJ9.eyJuaWNrbmFtZSI6ImFudG9uaW9kZXBlcmlvIiwibmFtZSI6ImFudG9uaW9kZXBlcmlvQGdtYWlsLmNvbSIsInBpY3R1cmUiOiJodHRwczovL3MuZ3JhdmF0YXIuY29tL2F2YXRhci84MWU2ODllODE4NmYwOWE2NmUzNmE5ZjA4MDIyZmMyMD9zPTQ4MCZyPXBnJmQ9aHR0cHMlM0ElMkYlMkZjZG4uYXV0aDAuY29tJTJGYXZhdGFycyUyRmFuLnBuZyIsInVwZGF0ZWRfYXQiOiIyMDE4LTA0LTIzVDA4OjQ3OjA1LjUxN1oiLCJlbWFpbCI6ImFudG9uaW9kZXBlcmlvQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJpc3MiOiJodHRwczovL3RpbGxlci5hdS5hdXRoMC5jb20vIiwic3ViIjoiZW1haWx8NWE4YThlYjNlZmU0ZWE3NzY2OWQwYmZmIiwiYXVkIjoicmJob2lCZUhpUGxRQzdOeTZab3BQR1VHeTdzbDFFMmMiLCJpYXQiOjE1MjQ0NzMyMjUsImV4cCI6MTUyNDUwOTIyNX0.H7vr1BB7yBI0luMuDnwLP1jvoldtjkAPqVhGXZ9UzD0g2ig3POtl0iSOrPpGIS32KVH_6H7EnNdtgP_GxI9ldy1X5DXeIx2pUxZsgR4E5ggc7BF_kNiKbzQBUjX5FoC1DgBnEiJIgokD17_j-duSFdn4-6HrJ3VHLFUT1JVbxS2wwmIlhbSzGh51GUxb5yR4zLZXV6LgW8lnPlRa6ph249smq3IsePDu8vKq-AapO1pvicf89OocD4gBNUqnxtRyCbGJyRunzLlYq9zWo5-gcvjacKajDWZSowldVCTsuv-LWF77uRd3MXAR5aKQXQOvnp3VQpCNifMISTNkBNiVqA",
            "scope": "openid profile email offline_access",
            "expires_in": 30758400,
            "token_type": "Bearer"
        }
    */
    saveTokenEndpointResponse = (responseObj: any) : Promise<boolean> => {

        recordAuthBreadCrumb('AuthService.saveTokenEndpointResponse.')

        var promises = []

        if(Config.getLogSensitiveFlag()){
            console.log('Token endpoint response obj:')
            console.log(responseObj)
        }

        /* Save any refresh token supplied...*/
        if(responseObj.refresh_token){
            
            if(Config.getLogSensitiveFlag()){
                console.log("*** responseObj.refresh_token:")
                console.log(responseObj.refresh_token)
            }

            var refreshTokenPromise =
                    this.authStorage.setRefreshToken(responseObj.refresh_token)
                        .then(_ => {
                            return this.authStorage.setAccessToken(responseObj.access_token)
                        })
                        .then(_ => {
                            let unixExpiry = AuthService.getExpiryUnixTimeInSeconds(responseObj.expires_in)
                            return this.authStorage.setAccessTokenExpiry(unixExpiry)
                        }).catch(err => {
                            return Promise.reject(AuthService.formatErrorMessage("Saving refresh token.", err))  
                        })

            //add to promises array ...
            promises.push(refreshTokenPromise)

        } else {
            recordAuthBreadCrumb("*** WARNING: No refresh token was sent back in the request. If not refreshing and you see this warning on first sign in, then you need to check Auth0 to enable.")
        }
        
        /* Save the access token...*/
        if(responseObj.access_token){

            var accessTokenPromise =
                    this.authStorage.setAccessToken(responseObj.access_token)
                        .then(_ => {
                            let unixExpiry = AuthService.getExpiryUnixTimeInSeconds(responseObj.expires_in)
                            return this.authStorage.setAccessTokenExpiry(unixExpiry)
                        }).catch(err => {
                            return Promise.reject(AuthService.formatErrorMessage("Saving access token.", err))
                        })
            
            //add to promises array ...
            promises.push(accessTokenPromise)
        }

        if(responseObj.id_token){
            recordAuthBreadCrumb("*** WARNING: id Tokens have been deprecated. Do not use. Disable in auth server.")
        }

        return Promise.all(promises)
                .then(success => { 
                    return true
                })
                .catch(err => {
                    return Promise.reject(AuthService.formatErrorMessage('Saving the token endpoint response.', err))
                })
    }
    

    /* *******
        
        Get the stored Access Token.

        If it has expired use the refresh token to get a new access token

    */
    getStoredAccessToken = () : Promise<?string> => {

        recordAuthBreadCrumb("AuthService getStoredAccessToken()")

        if (env.name === 'development') {
            // Dev/recording mode: skip the keychain and hand back a fake token.
            // The local mock server ignores the token anyway.
            return Promise.resolve('mock-access-token')
        }

        if(this.isCurrentlySignedIn()){
            return this.authStorage.getAccessTokenExpiry()
                .then(expiryUnix => {
                    if(expiryUnix){
                        if(moment.unix(expiryUnix) < moment()){
                            recordAuthBreadCrumb("Access token has expired.")
                            
                            return this.getNewAccessTokenWithRefreshToken()
                        } else {
                            recordAuthBreadCrumb("Access token is valid, and has not expired.")
                            return this.authStorage.getAccessToken()
                        }
                    } else {
                        return Promise.reject('Auth Service. Getting access-token-expiry from storage was successful. But its value is null or undefined.')
                    }
                    
                })
                .catch(err => {
                    return Promise.reject(AuthService.formatErrorMessage('Getting stored access token.', err))
                })
        } else {
            return Promise.reject('Attempted to get access token expiry. But user is currently not signed in.')
        }
        
    }

    /* *******
        
        Refresh Token

        We try to get a new access token (refresh) if we detect that the expiry on our current token has passed.
        
        NOTE: To have Auth0 send refresh tokens, you need to add the offline_access scope to your configs
        and you also need to enable "Allow Offline Access" in your Auth0 API dashboard settings
    */
    getNewAccessTokenWithRefreshToken = () : Promise<any> => {
        
        recordAuthBreadCrumb("Starting process to refresh access token.")
        return this.authStorage.getRefreshToken()
                .then(refreshToken => {
                    if(refreshToken){
                        recordAuthBreadCrumb("Getting refresh token from storage: Success.")
                        return this.requestAccessTokenWithRefresh(refreshToken)
                    } else { 
                        return Promise.reject('Getting refresh token from storage: Success. But result is null or undefined. Could not get new access token. We don\'t have a refresh token.')
                    }
                })
                .then(success => {
                    return this.authStorage.getAccessToken()
                })
                .catch(function (err) {
                    return Promise.reject(AuthService.formatErrorMessage('Get new access token with refresh token.', err))
                });
    }

    getRefreshTokenPostRequestOptions = (refreshToken: string) =>{

        return { 
            method: 'POST',
            url: this.config.tokenEndpoint,
            headers: { 'content-type': 'application/json' },
            body: `{"grant_type":"refresh_token",
                "client_id": "${this.config.clientId}",
                "refresh_token": "${refreshToken}"
            }`
          };
    }

    requestAccessTokenWithRefresh = (refreshToken: string): Promise<any> => {
        
        recordAuthBreadCrumb("Requesting access token with refresh token.")

        var _this = this
        
        let options = this.getRefreshTokenPostRequestOptions(refreshToken)

        return rp(options)
            .then(function(response) {
                recordAuthBreadCrumb('New access token received. Access token refreshed.')
                return _this.saveTokenEndpointResponse(JSON.parse(response))
            })
            .then(success => {
                
                //NOTE: We need to call this extra resolve explicitly for some reason
                //not having this doesn't resolve a successful promise
                return success
            })
            .catch(function (err) {
                return Promise.reject(AuthService.formatErrorMessage("Requesting new access token with the refresh token.", err))
            }); 
    }

    /* 
        Revoke Refresh token
    */
    getRevokeRefreshTokenRequestOptions = (refreshToken: string) => {
        return { 
            method: 'POST',
            url: this.config.revokeEndpoint,
            headers: { 'content-type': 'application/json' },
            body: `{
                "client_id": "${this.config.clientId}",
                "token": "${refreshToken}"
            }`
          };
    }

    requestRevokeRefreshToken = (refreshToken: string): Promise<any> => {

        recordAuthBreadCrumb("Revoking refresh token.")
        let options = this.getRevokeRefreshTokenRequestOptions(refreshToken)
            console.log('Requesting to revoking refresh token.')
            return rp(options)
                .then(function(response) {
                    recordAuthBreadCrumb('Refresh token revoked successfully.')
                    return true
                })
                .then(success => {
                    
                    //NOTE: We need to call this extra resolve explicitly for some reason
                    //not having this doesn't resolve a successful promise
                    return success
                })
                .catch(function (err) {
                    return Promise.reject(AuthService.formatErrorMessage("There was an error revoking the refresh token.", err))
                }); 
    }

    /* **** 
        UserInfo
    */

    getUserInfoRequestOptions = (accessToken: ?string) => {

        recordAuthBreadCrumb("AuthService.getUserInfoRequestOptions.")

        var bearerToken = ""
        if(accessToken){
            bearerToken = accessToken
        }

        return { 
            method: 'GET',
            url: this.config.userInfoEndpoint,
            headers: { 
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + bearerToken
             }
        };
    }

    getUserInfo = (): Promise<any> => {

        recordAuthBreadCrumb("AuthService.getUserInfo.")

        return this.getStoredAccessToken()
                    .then(accessToken => {
                        if(accessToken){
                            recordAuthBreadCrumb('Requesting user info.')
                            let options = this.getUserInfoRequestOptions(accessToken)
                            return rp(options)     
                        } else {
                            return Promise.reject('User info request can not be completed without an access token.')
                        }
                    })
                    .then(function(userInfoResponse) {
                        if(userInfoResponse){
                            if(Config.getLogSensitiveFlag()){
                                console.log('User Info Received: ' + userInfoResponse)
                            }
                            recordAuthBreadCrumb('User info request success.')
                            return JSON.parse(userInfoResponse)
                        } else {
                            return Promise.reject('No user info was received from Auth0.')
                        }
                    })
                    .catch(function (err) {
                        return Promise.reject(AuthService.formatErrorMessage("There was an error requesting user info.", err))
                    }); 
    }


    isCurrentlySignedIn = () : boolean => {
        return this.isSignedIn
    }



    /* **** 
        Sign out
    */
    signOut = () : Promise<any> => {
        
        var _this = this

        recordAuthBreadCrumb("Start signing out...")

        return this.authStorage.getRefreshToken()
            .then(refreshToken => {
                if(refreshToken){
                    return _this.requestRevokeRefreshToken(refreshToken) 
                } else { 
                    return Promise.reject('Attempting to get refresh token. But no refresh token was found.')
                }
            })
            .catch(err => { 
                
                // log an exception here but let the promise chain proceed to clear out the keytars
                recordAuthBreadCrumb("Exception on sign out, in the process to revoke refresh token.", err)
            })
            .then(_ => {
                recordAuthBreadCrumb("Finalising sign out: removing refresh token.")
                return _this.authStorage.removeRefreshToken()
            })
            .then(didDelete => {   
                recordAuthBreadCrumb("Finalising sign out: removing access token.")
                return _this.authStorage.removeAccessToken()
            })
            .then(didDelete => { 
                //throw new Error('Test')
                recordAuthBreadCrumb("Finalising sign out: removing access token expiry.")
                return _this.authStorage.removeAccessTokenExpiry()
            })
            .then(didDelete => { 

                // indicate that we are now signed out
                this.isSignedIn = false

                //remove Sentry user context
                recordAuthBreadCrumb("Sign out complete.")
                unsetUserContext()
                return didDelete
            })
            .catch(err => {

                this.isSignedIn = false

                //re throw error 
                throw err
                
            })
    }

    /* **** 

        Auth Helper functions
    */

    static formatErrorMessage(errorMessage: string, error: any) : ?string {
        return recordAuthBreadCrumb(errorMessage, error)
    }

    static getExpiryUnixTimeInSeconds(secondsFromNow: number) : number {
        return moment().add(secondsFromNow, 'seconds').unix()
    }

    static getParameterByName(name: string, url: string) : ?string {

        name = name.replace(/[\[\]]/g, "\\$&");
        var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
            results = regex.exec(url);
        if (!results) return null;
        if (!results[2]) return '';
        return decodeURIComponent(results[2].replace(/\+/g, " "));
    }
      
    static base64URLEncode(str: Buffer) : string {

        return str.toString('base64')
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
    }
      
    static sha256(buffer: string) : Buffer  {
        return crypto.createHash('sha256').update(buffer).digest();
    }
}