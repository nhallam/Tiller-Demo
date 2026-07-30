//@flow
import Config from 'config/Config'
import IPCCentre from "native/ipc/IPCCentre";
const { setUserContext, addBreadcrumb, init, captureException } = require('@sentry/electron');
var packageJson = require('../../package.json');


export function initSentry(){
  
  if(Config.getDisableSentryLoggingFlag()) return;

  init({
    dsn: Config.getSentryDsn(),
    environment: env.name,
    release: packageJson.name + '-' + packageJson.version,
    maxBreadcrumbs: 100
  })
}


export function initialiseUserContext(id: string, email: string){

  if(Config.getDisableSentryLoggingFlag()) return;

  setUserContext({
    id: id,
    email: email
  })
}

export function unsetUserContext(){

  if(Config.getDisableSentryLoggingFlag()) return;

  setUserContext()  
}


export function recordBreadCrumb(message: string, err: ?Error){

  var crumbMessage = message
  var level = 'info'
  if(err){
    crumbMessage = "Error ***!: " + message + ' -> error object: ' + getErrorString(err)
    level = 'error'

    if(Config.getLogSensitiveFlag()){
      console.log("(crumb error) recordBreadCrumb: " + crumbMessage)
    }
  } else {
    //console.log('(crumb) ' + crumbMessage)
  }
  
  if(Config.getDisableSentryLoggingFlag()) return;
  
  try 
  {
    addBreadcrumb({
      message: crumbMessage,
      category: 'app',
      level: level
    })
  } catch (err) {
    if(Config.getLogSensitiveFlag()){
      console.log("Error ***!: in function recordBreadCrumb. error object: " + getErrorString(err))
    }
  }
}


export function recordAuthBreadCrumb(message: string, err: ?Error): ?string {


  var crumbMessage = message
  var level = 'info'
  if(err){

    crumbMessage = "Error ***!: " + message + '. error object: ' + getErrorString(err)
    level = 'error'

    if(Config.getLogSensitiveFlag()){
      console.log("(auth error crumb) recordAuthBreadCrumb: " + crumbMessage)
    }

  } else if(Config.getLogSensitiveFlag()){
    console.log('(auth crumb) ' + crumbMessage)
  }

  if(Config.getDisableSentryLoggingFlag()) return;

  
  try  {
      addBreadcrumb({
        message: crumbMessage,
        category: 'auth',
        level: level
      })

    } catch (err) {
      if(Config.getLogSensitiveFlag()){
        console.log("Error ***!: in function recordAuthBreadCrumb (addBreadcrumb). error object: " + getErrorString(err))
      }
    }

    return crumbMessage
}


export function sendErrorToSentry(err: Error){

  try{

    if(err){

      if(Config.getLogSensitiveFlag()){
        console.log('(sentry error) sendErrorToSentry. error object: ' + getErrorString(err))
      }
      
      if(Config.getDisableSentryLoggingFlag()) return;

      //send Error object to sentry here
      captureException(err)  

    } else {

      // if for some reason the error object here is null
      if(Config.getLogSensitiveFlag()){
        console.log('(sentry error) sendErrorToSentry: Unhandled exception. No further error information available as error object passed in is null.')
      }

      if(Config.getDisableSentryLoggingFlag()) return;

      //send Error object to sentry here
      captureException(new Error('Unhandled exception. No further error information available as error object passed in is null.'))
    }
    
  } catch(error){
    if(Config.getLogSensitiveFlag()){
      console.log("Error ***!: in function sendErrorToSentry: " + getErrorString(error))
    }
  }
}

export function throwTestUnhandledError(){
  const testUnhandledPromise = new Promise((resolve, reject) => {
    console.log('Testing catching an unhandled promise.')
    reject('Testing catching an unhandled promise.')
  })

  testUnhandledPromise.then(_ => {
    console.log('Should not get here')
  })
}

export function getErrorString(err: Error): string {
  if(err){
    return JSON.stringify(err, Object.getOwnPropertyNames(err))
  } else {
    return "error object is null."
  }
}

/*
  Custom error to encapsualate a Tiller API error

  Note:
  interface Response extends Body {
      readonly body: ReadableStream | null;
      readonly headers: Headers;
      readonly ok: boolean;
      readonly redirected: boolean;
      readonly status: number;
      readonly statusText: string;
      readonly type: ResponseType;
      readonly url: string;
      clone(): Response;
  }
*/
export class TillerApiError extends Error {

  status: number
  
  constructor(status: number){
    super()
    this.status = status
  }

  /*
     We update the message of the Error object
     to include more detail from the response object
     This will be helpful in seeing more context in Sentry
  */
  updateMessage = (response: Response): Promise<string> => {
    
    const statusText = response.statusText
    const status = response.status.toString()
    const url = response.url

    return response.text()
            .then(responseString => {
              if(responseString){
                this.message = `A Tiller API error occured. Response Object Details -> ` + 
                              `url: ${url} ` + 
                              `status: ${status} ` + 
                              `statusText: ${statusText} ` + 
                              `responseBody: ${responseString}`
              } else {
                this.message = `A Tiller API error occured. Could not read response JSON. ` + 
                            `Other Response Info -> ` + 
                            `url: ${url} ` + 
                            `status: ${status} ` + 
                            `statusText: ${statusText}`
              }
              return this.message
              
            }).catch(err => {
              this.message = `A Tiller API error occured. Could not read response JSON. ` + 
                      `Other Response Info -> ` + 
                      `url: ${url} ` + 
                      `status: ${status} ` + 
                      `statusText: ${statusText}`
                  
              return this.message
            })

    
  }
}

