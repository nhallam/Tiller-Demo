//@flow
import Config from 'appSrc/config/Config'
import {initSentry} from 'analytics/sentry'
var packageJson = require('../../package.json');


/*
  Why init here as well as in sentry?

  This file gets included with BrowserWindows in webPreferences.preload config option
  as such when this file is imported we automatically run the sentry init method

  In sentry, there is a function to explictly call the init service.
  We use this in the main function

*/
initSentry()
