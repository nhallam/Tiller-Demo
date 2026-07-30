//@flow
import { expect } from "chai";
import Config from 'config/Config'


describe("Production Config Settings", () => {

  // Helper function
  function checkProductionConfig(testName: string, actualConfigValue: any, expectedValue: any){
    if(env.name == 'production'){
      it(testName, () => {
        expect(actualConfigValue).to.equal(expectedValue);
      });
    } else {
      it.skip('Skipping test -> \"' + testName + '\". This test run is currently running in a non-production environment')
    }
  }

  checkProductionConfig("check prod config: name", env.name, 'production')

  checkProductionConfig("check prod config: serverUrl", Config.getServerUrl(), 'https://api.gettiller.com/graphql')
  checkProductionConfig("check prod config: serverHealthCheck", Config.getServerHealthCheck(), 'https://api.gettiller.com/')
  checkProductionConfig("check prod config: serverHealthPollInterval", Config.getServerHealthPollInterval(), 30000)
  checkProductionConfig("check prod config: serverRequestTimeout", Config.getServerRequestTimeout(), 30000)
  checkProductionConfig("check prod config: autoUpdateInterval", Config.getAutoupdateInterval(), 60000)

  checkProductionConfig("check prod config: disableSentryLogging", Config.getDisableSentryLoggingFlag(), false)
  checkProductionConfig("check prod config: openDevTools", Config.getOpenDevToolsFlag(), false)
  checkProductionConfig("check prod config: openRelayDevTools", Config.getOpenRelayDevToolsFlag(), false)
  checkProductionConfig("check prod config: logSensitive", Config.getLogSensitiveFlag(), false)

  checkProductionConfig("check prod config: accountName", Config.getAccountName(), 'Tiller')
  checkProductionConfig("check prod config: accessTokenKey", Config.getAccessTokenKey(), 'com.gettiller.electron.access-token')
  checkProductionConfig("check prod config: accessTokenExpiryKey", Config.getAccessTokenExpiryKey(), 'com.gettiller.electron.access-token-expiry')
  checkProductionConfig("check prod config: refreshTokenKey", Config.getRefreshTokenKey(), 'com.gettiller.electron.refresh-token')

  checkProductionConfig("check prod config: auth0Config.audience", Config.getAuthConfig().audience, 'https://api.gettiller.com/')
  checkProductionConfig("check prod config: auth0Config.clientId", Config.getAuthConfig().clientId, 'bU5LI6NprOVtRMXCqVE5zDVaCb5uu94j')
  checkProductionConfig("check prod config: auth0Config.authorizeEndpoint", Config.getAuthConfig().authorizeEndpoint, 'https://login.gettiller.com/authorize')
  checkProductionConfig("check prod config: auth0Config.redirectUri", Config.getAuthConfig().redirectUri, 'https://login.gettiller.com/mobile')
  checkProductionConfig("check prod config: auth0Config.tokenEndpoint", Config.getAuthConfig().tokenEndpoint, 'https://login.gettiller.com/oauth/token')
  checkProductionConfig("check prod config: auth0Config.revokeEndpoint", Config.getAuthConfig().revokeEndpoint, 'https://login.gettiller.com/oauth/revoke')
  checkProductionConfig("check prod config: auth0Config.userInfoEndpoint", Config.getAuthConfig().userInfoEndpoint, 'https://login.gettiller.com/userinfo')
  checkProductionConfig("check prod config: auth0Config.scope", Config.getAuthConfig().scope, 'offline_access%20openid%20email%20profile')

})