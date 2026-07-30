//@flow
export type AuthServiceConfig = {
    authorizeEndpoint: string,
    clientId: string,
    audience: string,
    scope: string,
    redirectUri: string,
    tokenEndpoint: string,
    revokeEndpoint: string,
    userInfoEndpoint: string
}

export default class Config {

    static isWin() : boolean {
        return (process.platform === "win32")
    }

    static getAccountName() : string {
        return env.authStorage.accountName
    }

    static getAccessTokenKey() : string {
        return env.authStorage.accessTokenKey
    }

    static getAccessTokenExpiryKey() : string {
        return env.authStorage.accessTokenExpiryKey
    }

    static getRefreshTokenKey() : string {
        return env.authStorage.refreshTokenKey
    }

    static getLogSensitiveFlag() : boolean {
        return env.logSensitive
    }

    static getAutoupdateInterval() : number {
        return env.autoUpdateInterval
    }

    static getOpenRelayDevToolsFlag() : boolean {
        return env.openRelayDevTools
    }

    static getShowTestOverlayFlag() : boolean {
        return env.showTestOverlay
    }

    static getOpenDevToolsFlag() : boolean {
        return env.openDevTools
    }

    static getDisableSentryLoggingFlag() : boolean {
        return env.disableSentryLogging
    }
    
    static getServerHealthCheck(): string {
        return env.serverHealthCheck
    }

    static getServerRequestTimeout(): number {
        return env.serverRequestTimeout
    }

    static getServerHealthPollInterval(): number {
        return env.serverHealthPollInterval
    }

    static getErrorStatusLingerInterval(): number {
        return env.errorStatusLingerInterval
    }

    static getServerUrl(): string {
        
        if(Config.isWin() && env.name === "development"){
            return env.serverUrlDev
        } else {
            return env.serverUrl
        }   
    }

    static getSentryDsn(): string {
        return env.sentryDsn
    }

    static getGaTrackingCode(): string {
        return env.gaTrackingCode
    }

    static getMixpanelToken(): string {
        return env.mixpanelToken
    }

    static getAuthConfig() : AuthServiceConfig {

        var authConfig : AuthServiceConfig = {
          clientId: env.auth0.clientId,
          authorizeEndpoint: env.auth0.authorizeEndpoint,
          audience: env.auth0.audience,
          scope: env.auth0.scope,
          redirectUri: env.auth0.redirectUri,
          tokenEndpoint: env.auth0.tokenEndpoint,
          revokeEndpoint: env.auth0.revokeEndpoint,
          userInfoEndpoint: env.auth0.userInfoEndpoint
        }
        return authConfig
    }

}