// @flow
import events from "events";
import { InputAction } from "./InputAction.js"
import TillerDevice from "./devices/TillerDevice.js"
import KeyboardDevice from "./devices/KeyboardDevice.js"
import { Events } from '../ipc/EventMessages'

//All input gets sent through to the Input Proxy for processing
export default class InputActionProxy extends events.EventEmitter {

  tillerDevice: TillerDevice
  keyboardDevice: KeyboardDevice

  constructor() { super(); }

  startListening() {

      var _this = this

      this.tillerDevice = new TillerDevice()
      this.tillerDevice.on(Events.TillerDeviceAction, (message, turnByte) => {
        let inputAction = _this.mapTillerDeviceMessageToAction(message)
        _this.emit(Events.InputAction, inputAction, turnByte)
      });
      this.tillerDevice.startListening()

      this.keyboardDevice = new KeyboardDevice()
      this.keyboardDevice.on(Events.KeyboardAction, (keyName) => {
        let inputAction = _this.mapKeyboardDeviceMessageToAction(keyName)
        _this.emit(Events.InputAction, inputAction)
      });
      this.keyboardDevice.startListeningForKeyPresses()
  }

  ledOn = (colour: string) => {
    //console.log('ledOn', colour);
    
    if(this.tillerDevice){
      this.tillerDevice.setLedOn(colour)
    }
  }

  ledOff = () => {
    //console.log('ledOff');

    if(this.tillerDevice){
      this.tillerDevice.setLedOff()
    }
  }

  /* 
    Map messages from tiller device to app InputAction messages
  */
  mapTillerDeviceMessageToAction(message: string) : string {
    
    switch(message)  {
      case "CONNECT":
        return InputAction.Connect
      case "DISCONNECT":
        return InputAction.Disconnect
      case "TOUCH":
        return InputAction.Touch
      case "RELEASE":
        return InputAction.Release
      case "TAP":
        return InputAction.Tap
      case "DOUBLETAP":
        return InputAction.DoubleTap
      case "TRIPLETAP":
        return InputAction.TripleTap
      case "CLOCKWISE":
        return InputAction.Clockwise
      case "ANTICLOCKWISE":
        return InputAction.Anticlockwise
      default:
        return ""
    }
  }

  /* 
    Map messages from keyboard device to app InputAction messages
  */
  mapKeyboardDeviceMessageToAction(message: string) : string {
    switch(message)  {
      case "UP":
        return InputAction.Up
      case "DOWN":
        return InputAction.Down
      case "ENTER":
        return InputAction.Enter
      case "ESCAPE":
        return InputAction.Escape
      default:
        return InputAction.AnyKey
    }
  }
}