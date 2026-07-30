//@flow
import events from 'events'
import InputActionProxy from 'native/input/InputActionProxy'
import AuthService from 'auth/AuthService'

export default class TimerStatusStore extends events.EventEmitter {

  isSignedIn: boolean;
  isAnyTimerRunning: boolean;
  timerColour: string;
  inputActionProxy: InputActionProxy;
  authService: AuthService;

  constructor(inputActionProxy: InputActionProxy, authService: AuthService){
    
    super();

    this.inputActionProxy = inputActionProxy;
    this.authService = authService;
  } 

  /* 
    These Events are called on the Main process
    Hook these in from the main.js file
  */
  onApplicationStart = () => {
    
    if(this.authService.isCurrentlySignedIn()){
      this.onSignIn();
    } else {
      this.onSignout();
    }
  }

  onDeviceConnected = () => {
    //console.log('onDeviceConnected', this.timerColour, this.isAnyTimerRunning);
    if(this.inputActionProxy){
      if(this.isAnyTimerRunning){
        this.showRunningTime(this.timerColour);
      } else {
        this.hideRunningTime();
      }  
    }
  }

  /* 
    These events are called from the Rendered (Hud)
    Hook these in from the IPC Centre
  */
 onReadyToUpdateStore = (runningTimerInfo: any) => {

    const runningTimerInfoJSON = JSON.parse(runningTimerInfo);

    this.isAnyTimerRunning = (runningTimerInfoJSON.isAnyTimerRunning == 'true');
    this.timerColour = runningTimerInfoJSON.currentTimerColour;

    //if(this.isAnyTimerRunning === false) console.log("!!!!!!!TIMER IS not RUNNING!!!!!!!");

    if(this.inputActionProxy) {
      if(this.isAnyTimerRunning) {
        this.showRunningTime(this.timerColour);
      } else {
        this.hideRunningTime();
      }  
    }
  }

  onTimerStarted = (colour: string) => {
    console.log('onTimerStarted');
    this.isAnyTimerRunning = true;
    this.timerColour = colour;
    if(this.inputActionProxy){
        this.showRunningTime(this.timerColour);
    }
  }

  onTimerStopped = () => {
    this.isAnyTimerRunning = false;
    if(this.inputActionProxy){
        //this.hideRunningTime();
    }
  }

  showRunningTime = (colour: string) => {
    //console.log('showRunningTime', colour);
    this.inputActionProxy.ledOn(colour)
  }

  hideRunningTime = () => {
    this.inputActionProxy.ledOff()
    this.clearSystemTrayLabel()
  }

  onSignIn = () => {
    this.isSignedIn = true
  }

  onSignout = () => {
    this.isSignedIn = false
    this.clearSystemTrayLabel()
  }

  /* 
    System tray events 
    
    Note: This currently gets triggered from 
      -> hud_running_timer.js

    and thus is dependent on a running hud window instance
    Need to remove this dependency later.

    Although it is also advantageous as it is perfectly in sync 
    with the running time displayed in the Hud also

  */
  updateSystemTrayTimeLabel = (time: string, colour: string) => {
    //console.log('updateSystemTrayTimeLabel');
    if(this.isSignedIn && this.isAnyTimerRunning){
      // We are using events here instead of passing a reference
      // to the system tray in the constructor to avoid circular references
      this.emit('system-tray-label-update', time, colour)
    } else {
      this.clearSystemTrayLabel()
    }
  }

  clearSystemTrayLabel = () => {
    //console.log('clearSystemTrayLabel');
    this.emit('system-tray-label-update', "")
  }
}