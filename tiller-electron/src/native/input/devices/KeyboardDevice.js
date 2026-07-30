import events from "events"
import { ipcMain } from 'electron'
import { Events } from '../../ipc/EventMessages'

export default class KeyboardDevice extends events.EventEmitter {

    constructor() {  super(); }

    startListeningForKeyPresses(){

        var _this = this
        
        ipcMain.on('keyboard-key-press-received', (event, arg) => { 

            var keyboardKeyName = _this.mapKeyboardKeyCodeToName(event)
            _this.emit(Events.KeyboardAction, keyboardKeyName) //pass on to the InputProxy to handle
         })
    }    
    
    mapKeyboardKeyCodeToName(keyboardCode: number): string {

        switch (keyboardCode) {
            case 38: 
                return "UP"
            case 40: 
                return "DOWN"
            case 13:
                return "ENTER"
            case 27: 
                return "ESCAPE"
            default:
                break;
        }
    }
}