import { expect } from "chai";
import 'babel-polyfill';
import AuthService from './AuthService'
import Config from 'config/Config'
import AuthStorage from "appSrc/native/storage/AuthStorage";


describe("AuthService", () => {
  it("isValidAccessCodeCallBackUrl", () => {

    const redirectEndpoint = Config.getAuthConfig().redirectUri
    const callbackUrl = redirectEndpoint + "?code=77777PKZ67SJRP77"
    const auth = new AuthService(Config.getAuthConfig())
    
    expect(auth.isValidAccessCodeCallBackUrl(callbackUrl)).to.equal(true);
  });

  it("isValidAccessCodeCallBackUrl return false for invlaid url", () => {
    const callbackUrl = "https://login.gettiller.com/login?state=7wcN28F9H3PNgiY9Y5jSgq1R0pYu_9Ok&client=V0ZqUCv1AnzemIyx0QJa4PMHfjb6t9bq&protocol=oauth2&audience=https%3A%2F%2Flocalhost%3A8080&scope=offline_access%20openid%20email%20profile&response_type=code&code_challenge=EPu8ufmEiS2sbPa615_MPOmon2RygdCe1GHQcLuWjWQ&code_challenge_method=S256&redirect_uri=https%3A%2F%2Ftiller-dev.au.auth0.com%2Fmobile"
    const auth = new AuthService(Config.getAuthConfig())
    
    expect(auth.isValidAccessCodeCallBackUrl(callbackUrl)).to.equal(false);
  });

  it("getParameterByName", () => {
    const callbackUrl = "https://tiller-dev.au.auth0.com/mobile?code=77777PKZ67SJRP77"
    let authCode = AuthService.getParameterByName('code', callbackUrl)
    
    expect(authCode).to.equal("77777PKZ67SJRP77");
  });
  
  // it('requestAccessTokenWithRefresh', () => {
    
  //   //this refresh token was generated against the dev auth0 tenant
  //   const longLivedTestRefreshToken = "vuPQ-VXJnS1Z3ev61K4DCmmaeaMA-t72t9VNzhVH1WdTa"
    
  //   const authService = new AuthService(Config.getAuthConfig())
  //   return authService.requestAccessTokenWithRefresh(longLivedTestRefreshToken)
  //   .then(success => {
  //     expect(success)
  //   }).then(_ => {
  //     //clean up storage

  //     const authStorage = new AuthStorage()

  //     authStorage.removeRefreshToken()
  //         .then(_ => { console.log("Removing refresh token success")})
  //         .catch(err => { 
  //             console.log("Removing refresh token", err)
  //         })

  //     authStorage.removeAccessToken()
  //         .then(_ => { console.log("Removing access token success")})
  //         .catch(err => { 
  //           console.log("Removing access token", err)
  //         })

  //     authStorage.removeAccessTokenExpiry()
  //         .then(_ => { console.log("Removing access token expiry success")})
  //         .catch(err => { 
  //           console.log("Removing access token expiry", err)
  //         })
  //   })
  // })

  // it('requestRevokeRefreshToken', () => {
    
  //   //this refresh token was generated against the dev auth0 tenant
  //   const longLivedTestRefreshToken = "rQx7SNeziX6r3pMcH1ycBOOkp1HvT93uvUKnwVwN4kHCY"
    
  //   const authService = new AuthService(Config.getAuthConfig())
  //   return authService.requestAccessTokenWithRefresh(longLivedTestRefreshToken)
  //                       .then(success => {
  //                         return authService.requestRevokeRefreshToken(longLivedTestRefreshToken)
  //                       })
  //                       .then(success => {
  //                         expect(success)
  //                       })
  // })

  
})
