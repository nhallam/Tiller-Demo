//@flow
import electron, {ipcMain, app } from 'electron'
import {simulateTrayClick} from '../main'
import SettingsService from 'appSrc/settings/SettingsService'


import AuthService from 'auth/AuthService'
import WindowManager from 'native/windows/WindowManager'
import TimerStatusStore from 'appSrc/store/TimerStatusStore'

export default class IPCCentreTestUtils {

  windowManager: WindowManager
  timerStatusStore: TimerStatusStore
  authService: AuthService
  
  constructor(
      windowManager: WindowManager, 
      timerStatusStore: TimerStatusStore, 
      authService: AuthService
  ){

      this.authService = authService
      this.windowManager = windowManager
      this.timerStatusStore = timerStatusStore
  }

  startListeningForTestMessages() {

    if(env.name === 'test'){
      console.log('Listening for Test Ipc messages')
      this.listenSetOnboarding()
      this.listenForSignOut()
      this.listenForSimulateTrayClick()
    }
  }

  listenSetOnboarding() {
      ipcMain.on('test-set-onboarding', (event, arg) => { 
          const isOnboarding = arg
          var settingsService = new SettingsService();
          settingsService.setOnboarding(isOnboarding)
              .then(success => {
                event.returnValue = isOnboarding
              })
      });
  }

  listenForSignOut() {

    ipcMain.on('test-sign-out', (event, arg) => { 
        this.authService
              .signOut()
              .then(didSignout => {
                event.returnValue = didSignout
              })
    })
  }

  listenForSimulateTrayClick(){

    ipcMain.on('test-tray-click', (event, arg) => { 
      console.log('test******1')
      simulateTrayClick()
      
    });
  }

}