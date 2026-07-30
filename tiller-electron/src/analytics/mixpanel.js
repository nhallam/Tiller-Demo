//@flow
import Config from 'config/Config'
import { getIp } from 'analytics/ip'
import SettingsStorage from 'native/storage/SettingsStorage'
import { sendErrorToSentry, recordBreadCrumb } from 'analytics/sentry'

var packageJson = require('../../package.json');

// grab the Mixpanel factory
var Mixpanel = require('mixpanel');
var mixpanel;

export function initMixPanel(){

  // initialize mixpanel client configured to communicate over https
  mixpanel = Mixpanel.init(Config.getMixpanelToken(), {
      protocol: 'https'
  });
}

export function mixpanelIdentify(auth0UserId: string, emailAddress: string){

  if(!mixpanel){
    initMixPanel()
  }

  //save the email to our key storage
  SettingsStorage.setEmail(emailAddress)

  //this creates or updates a "user" in our mixpanel account
  mixpanel.people.set(
    emailAddress, { 
      "$email": emailAddress,    // only special properties need the $
      "$last_login": new Date()
    }
  );
  
}

/*
  Tracking method aliases 
*/
export function trackAutoUpdate(event: string, version: ?string){
  
  if(!mixpanel){
    initMixPanel()
  }

  if(mixpanel){

    console.log('Mixpanel trackAutoUpdate: ' + event)

    var versionString = ""
    if(version){
      versionString = version
    }

    SettingsStorage.getEmail()
      .then(email => {
        if(email){
          mixpanel.track(event, {
            distinct_id: email,
            ip: getIp(),
            type: 'autoupdate',
            version: versionString
          })
        } else {
          mixpanel.track(event, {
            ip: getIp(),
            type: 'autoupdate',
            version: versionString
          })
        }
      })
      .catch(err => {
        recordBreadCrumb('SettingsStorage.getEmail(). Failed to get.', err)
        sendErrorToSentry(err)
        return false
      })
    
  } else {
    console.log("WARNING: Mixpanel instance not set")
  }
}

export function track(event: string, type: ?string){

  if(!mixpanel){
    initMixPanel()
  }
  
  if(mixpanel){

    var eventType = "user"
    if(type){
      eventType = type
    }

    SettingsStorage.getEmail()
      .then(email => {
        if(email){
          mixpanel.track(event, {
            distinct_id: email,
            ip: getIp(),
            type: eventType,
            version: packageJson.version
          })
        } else {
          mixpanel.track(event, {
            ip: getIp(),
            type: eventType,
            version: packageJson.version
          });
        }
      })
      .catch(err => {
        recordBreadCrumb('SettingsStorage.getEmail(). Failed to get.', err)
        sendErrorToSentry(err)
        return false
      })
    

  } else {
    console.log("WARNING: Mixpanel instance not set")
  }
}

export function trackTimeEdit(event: string, timeEditActionType: string){

  if(!mixpanel){
    initMixPanel()
  }

  
  if(mixpanel){

    var eventType = "user"

    SettingsStorage.getEmail()
      .then(email => {
        if(email){
          mixpanel.track(event, {
            distinct_id: email,
            ip: getIp(),
            type: eventType,
            timeEditActionType: timeEditActionType,
            version: packageJson.version
          });
        } else {
          mixpanel.track(event, {
            ip: getIp(),
            type: eventType,
            timeEditActionType: timeEditActionType,
            version: packageJson.version
          });
        }
      })
      .catch(err => {
        recordBreadCrumb('SettingsStorage.getEmail(). Failed to get.', err)
        sendErrorToSentry(err)
        return false
      })

  } else {
    console.log("WARNING: Mixpanel instance not set")
  }
}

export function trackComment(event: string, commentType: string){

  if(!mixpanel){
    initMixPanel()
  }
  
  if(mixpanel){

    var eventType = "user"

    SettingsStorage.getEmail()
      .then(email => {
        if(email) {
          mixpanel.track(event, {
            distinct_id: email,
            ip: getIp(),
            type: eventType,
            commentType: commentType,
            version: packageJson.version
          });
        } else {
          mixpanel.track(event, {
            ip: getIp(),
            type: eventType,
            commentType: commentType,
            version: packageJson.version
          });
        }
      })
      .catch(err => {
        recordBreadCrumb('SettingsStorage.getEmail(). Failed to get.', err)
        sendErrorToSentry(err)
        return false
      })
    
    
    
  } else {
    console.log("WARNING: Mixpanel instance not set")
  }
}

