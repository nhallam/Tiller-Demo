//@flow
import SettingsStorage from '../native/storage/SettingsStorage'
import { sendErrorToSentry, recordBreadCrumb } from 'analytics/sentry'

export default class SettingsService {

  onboarding: boolean

  constructor(){}

  initialise = () : Promise<boolean> => {
    return this.getOnboardingAsync()
  }

  getOnboardingAsync = () : Promise<boolean> => {

    return SettingsStorage.getOnboarding()
            .then(onboarding => {
              
              this.onboarding = onboarding //set onboarding flag

              if(onboarding){
                recordBreadCrumb('SettingsService.initialising. Current stored onboarding value: true')
                return onboarding
              } else { 
                recordBreadCrumb('SettingsService.initialising. Current stored onboarding value: false')
                return false
              }
            })
            .catch(err => {
              recordBreadCrumb('SettingsService.initialising. Failed to get.', err)
              sendErrorToSentry(err)
              return false
            })
  }
  
  getOnboarding = () : boolean => {

    // Recording mode: skip onboarding and go straight to the timers.
    // Remove this line to restore the normal onboarding flow.
    return false

    if(typeof this.onboarding === 'undefined'){
      sendErrorToSentry(new Error('Onboarding flag in SettingsService is undefined.'))
      return false //disable onboarding if any errors getting the onboarding flag.
    } else {
      return this.onboarding
    }
  }

  setOnboarding = (onboarding: boolean) : Promise<boolean> => {

    return SettingsStorage.setOnboarding(onboarding)
            .then(success => {
              if(success){
                this.onboarding = onboarding //set onboarding flag
                recordBreadCrumb('settingsService(). setOnboarding. Successfully set.')
                return success
              } else {
                recordBreadCrumb('settingsService(). setOnboarding. Failed to set.')
                return false
              }
            })
            .catch(err => {
              recordBreadCrumb('settingsService(). setOnboarding. Failed to set.', err)
              sendErrorToSentry(err)
              return false
            })
  }
}