import React, { Component } from 'react';
import electron, { ipcRenderer } from 'electron';
import events, { EventEmitter } from 'events';
import _ from 'lodash';

import {
  createFragmentContainer,
  createRefetchContainer,
  graphql,
} from 'react-relay';
import { withRouter } from 'found';

import PropTypes from 'prop-types';
import moment from 'moment';

import ReactCSSTransitionGroup from 'react-addons-css-transition-group';

import IPCCentre from "native/ipc/IPCCentre";
import { InputAction } from "native/input/InputAction";
import HUDNav from 'hud/hud_nav';
import HUDForegroundTimersList from 'hud/hud_foregroundtimers_list';
import HUDBackgroundTimersList from 'hud/hud_backgroundtimers_list';
import Onboarding from 'hud/onboarding/onboarding';
import SettingsService from 'appSrc/settings/SettingsService'
import HUDDetailViewTimerManage from 'hud/hud_detail_view_timer_manage';

import NetworkReachability from 'common/network_reachability';
import TillerReachability from 'common/tiller_reachability';

import { createEaseAnimations } from 'hud/hud_animation';
import { guid } from 'js/utils';

import HudErrorStatus from 'hud/errors/hud_error_status';
import CreateNewTimerMutation from '../../mutations/CreateNewTimerMutation';
import BulkUpdateTimersMutation from '../../mutations/BulkUpdateTimersMutation';

import { modernEnvironment } from 'js/relay';

import { 
  getRunningTimeslot, 
  getMomentObjFromString,
  getNowISOString,
  isValidRangeFromStrings,
  getISOString,
  getRunningTimerInfo,
  getIndexOfCurrentRunningTimer
} from 'js/timer_timeslot_utils';

import {
  getTimerTreeData,
  mapGetTimersData,
  getFlatTimersWithParentPaths,
  getFlatTimersFromTimerTree,
  mutateAndUpdateSortIndexesOnTimerTree,
} from 'js/timer_tree_utils';

import {
  createTimeslotForNow,
  updateAndCloseTimeslot
} 
from '../../mutations/repos/timeslot_repo';

import { track } from 'analytics/mixpanel';

import mouseWheel from 'mouse-wheel';
import Config from 'config/Config';

const propTypes = {
  viewer: PropTypes.object.isRequired,
  relay: PropTypes.object.isRequired,
};

export const HudTimersQuery = graphql`
    query hud_Timers_Query($start: String, $end: String, $isArchived: Boolean) {
      viewer {
        id
        ...hud_viewer
      }
    }
`;

//Used to pass in graphql arguments in admin_entry.js
export function getHudTimersQueryArguments(){
  return {
    startString: getISOString(moment().startOf('day')),
    endString: getISOString(moment().endOf('day')),
    isArchived: false
  }
}

class HUD extends Component {
  constructor(props) {
    super(props);

    this.state = this.initialiseState(props)

    /* #region React Refs */
    this.touchIndicatorRef = React.createRef();
    this.touchIndicatorCodeRef = React.createRef();
    this.hudNavRef = React.createRef();
    this.searchInputRef = React.createRef();
    //this.navEditRef = React.createRef();
    //this.navReportsRef = React.createRef();
    //this.navSettingsRef = React.createRef();

    /* #endregion */

    /* #region Timer index states */
    this.selectedTimerIndex = 0;
    this.runningTimerIndex = this.getRunningTimerIndex(this.state.timersFlatSearched);
    /* #endregion */
    
    this.createTimerListItem = null;

    this.singleTapTimer = "";
    this.tapCount = 0;

    this.acceptTaps = false;
    this.acceptTapsTimer = null;

    this.listScrollPosition = 0;
    this.listSnapPositionStart = 0;
    this.listSnapPositionDiff = 0;
    this.listSnapTimes = {};
    this.timerHeightPx = 100;

    this.mouseWheelListener;

    this.lastKeyPressed = null;

    this.detailTurnCountCloseThreshold = 0;
    this.inlineStyles = createEaseAnimations(
      this.detailTurnCountCloseThreshold, {
        x: 620 / 620,
        y: this.timerHeightPx / 640
      }
    );
  }

  initialiseState = (props) => {
    return {
      
      windowHeight: 0,
      refreshedTimers: true,

      /* #region component Data initialisers */
      timersFlat: getFlatTimersWithParentPaths(this.props.viewer.timers, false),
      timersFlatSearched: this.getTimersFlatSearched(getFlatTimersWithParentPaths(this.props.viewer.timers, false), ""),
      timersTree: getTimerTreeData(this.props.viewer.timers, false, undefined),
      searchedTimersFullPathIds: [],
      /* #endregion */
      
      /* #region Start/Stop In progress states */
      timerIdPending: null,
      startTimeStringPending: null,
      endTimeStringPending: null,
      /* #endregion */

      /* #region Hud modes */
      onboarding: props.onboarding,
      onboardingStep: 0,
      editMode: false,
      timerDetailOpen: true,
      hudVisible: false,
      /* #endregion */

      /* #region Search states */
      searchTerm: [],
      searchInputInFocus: false,
      /* #endregion Search states */

      /* #region Test specific states */
      mouseX: 0,
      mouseY: 0,
      selectedTimerIndexLabel: "0",
      runningTimerIndexLable: "0",

      errorStatusMessage: ""

      /* #endregion */

    };
  }

  getColourByTimerId = (id) => {

    console.log('getColourByTimerId', id);
    var colour = "#9A9A9A";
    var timer = null;

    if (id !== null) {
      timer = this.state.timersFlat.find(x => x.id === id);

      if (timer) {
        colour = timer.colour;
      }
    }

    return colour;

  }

  getIsBillableByTimerId = (id) => {

    console.log('getIsBillableByTimerId', id);
    var isBillable = false;
    var timer = null;

    if (id !== null) {
      const timer = this.state.timersFlat.find(x => x.id === id);

      if (timer) {
        isBillable = timer.isBillable;
      }

    }

    return isBillable;

  }

  handleCreateTimerItem = () => {
    const item = this.createTimerListItem;
    var grandParentId = null;
    var parentId = null;

    console.log('handleCreateTimerItem', item);
    //this.addNewTimer(item.name, null);

    /*
    this.addNewTimer(this.createTimerListItem.name, null);
    grandParentId: null
    grandParentName: ""
    isSearchObject: true
    name: "Project 1"
    parentId: null
    parentName: "Client 1"
    */

    // Total possible states:
    // 1. Grandparent doesn't exist, parent doesn't exist, child doesn't exist      create grandparent, parent, child
    // 2. Grandparent does exist, parent doesn't exist, child doesn't exist         create parent, child
    // 3. Grandparent does exist, parent does exist, child doesn't exist            create child --> We can get rid of this, it's superfluous
    // 4. Parent doesn't exist, child doesn't exist                                 create parent, child
    // 5. Parent does exist, child doesn't exist                                    create child
    // 6. Child doesn't exist                                                       create child

    // 1. Grandparent doesn't exist, parent doesn't exist, child doesn't exist      create grandparent, parent, child
    if (
      item.grandParentId === null && item.grandParentName !== "" &&
      item.parentId === null && item.parentName !== "" &&
      item.name !== ""
    ) {
      this.createGrandparentParentChild(item.grandParentName, item.parentName, item.name);
      return;
    }

    // 2. Grandparent does exist, parent doesn't exist, child doesn't exist         create parent, child
    if (
      item.grandParentId !== null &&
      item.parentId === null && item.parentName !== "" &&
      item.name !== ""
    ) {
      this.createParentChild(item.grandParentId, item.parentName, item.name);
      return;
    }

    // 3. Grandparent does exist, parent does exist, child doesn't exist            create child
    /*if (
      item.grandParentId !== null &&
      item.parentId !== null &&
      item.name !== ""
    ) {
      this.createChild(item.parentId, item.name);
      return;
    }*/

    // 4. Parent doesn't exist, child doesn't exist                                 create parent, child
    if (
      item.parentId === null && item.parentName !== "" &&
      item.name !== ""
    ) {
      this.createParentChild(null, item.parentName, item.name);
      return;
    }

    // 5. Parent does exist, child doesn't exist                                    create child
    if (
      item.parentId !== null &&
      item.name !== ""
    ) {
      this.createChild(item.parentId, item.name);
      return;
    }

    // 6. Child doesn't exist                                                       create child
    if (
      item.name !== ""
    ) {
      this.createChild(null, item.name);
      return;
    }

    console.log('nuttin');

  }

  createGrandparentParentChild = (grandParentName, parentName, name) => {

    console.log('createGrandparentParentChild', grandParentName, parentName, name);

    CreateNewTimerMutation.commit(
      modernEnvironment, 
      null, 
      grandParentName, 
      true, 
      false, 
      false, 
      0,
      0,
      "",
      getHudTimersQueryArguments(),
      (response, errorMsg) => {
        // Need to remember to update sort indexes here.
        //console.log('addNewTimer callback', response, response.createTimer.createdTimer.id);
        //this.refetch();
        //this.updateSortIndexes((response, parentName, name) => {
          //console.log('callback cgpc', response);
          this.createParentChild(response.createTimer.createdTimer.id, parentName, name);
        //})
      }
    )
  }

  createParentChild = (grandParentId, parentName, name) => {

    console.log('createParentChild', grandParentId, parentName, name);
    const colour = this.getColourByTimerId(grandParentId);
    const isBillable = this.getIsBillableByTimerId(grandParentId);

    CreateNewTimerMutation.commit(
      modernEnvironment, 
      grandParentId, 
      parentName, 
      true, 
      false, 
      isBillable, 
      0,
      0,
      colour,
      getHudTimersQueryArguments(),
      (response, errorMsg) => {
        // Need to remember to update sort indexes here.
        //console.log('addNewTimer callback', response, response.createTimer.createdTimer.id);
        //this.refetch();
        //this.updateSortIndexes((response, name) => {
          console.log('callback cpc', response);
          this.createChild(response.createTimer.createdTimer.id, name);
        //})
      }
    )
  }

  createChild = (parentId, name) => {

    console.log('!!!!!!!!!!!!!!!!!!!!!!!!!!createChild', parentId, name);

    //const colour = "";
    const sortIndex = 0;
    const timeBudgetTotal = 0;
    const timerQueryArgs = getHudTimersQueryArguments();
    const colour = this.getColourByTimerId(parentId);
    const isBillable = this.getIsBillableByTimerId(parentId);

    CreateNewTimerMutation.commit(
      modernEnvironment, 
      parentId, 
      name, 
      true, 
      false, 
      isBillable, 
      timeBudgetTotal,
      sortIndex,
      colour,
      timerQueryArgs,
      (response, errorMsg) => {
        // Need to remember to update sort indexes here.
        // console.log('addNewTimer callback', response, response.createTimer.createdTimer.id);
        this.updateSortIndexes(() => {
          console.log('!!!!!!!!!!!!!!!!!!!!!!!!!!!!!callback cc', this.state.searchTerm);
          // we want to remove the last item in search
          this.refetch(errorMsg);

          if (this.state.searchTerm.length === 3) {
            this.handleSearchInputChange([this.state.searchTerm[0], this.state.searchTerm[1], ""]);
          } else if (this.state.searchTerm.length === 2) {
            this.handleSearchInputChange([this.state.searchTerm[0], ""]);
          } else {
            this.handleSearchInputChange([""]);
          }
        })
      }
    )
  }

  updateSortIndexes = (completed) => {

    //Updates the sort indexes on the timers, but starting at the index of 1

    var timersTree = getTimerTreeData(this.props.viewer.timers, false, undefined);
    mutateAndUpdateSortIndexesOnTimerTree(timersTree);

    //get flat array of timers from the tree
    const updatedTimers = getFlatTimersFromTimerTree(timersTree)

    //...then bulk update all the timers to the server
    this.bulkUpdateTimers(updatedTimers, () => {
      if(completed){
        completed()
      } else {
        this.refetch()
      }
    })
  }

  bulkUpdateTimers = (updatedTimers, completed) => {
    BulkUpdateTimersMutation.commit(
      modernEnvironment,
      updatedTimers,
      () => {
        if(completed){
          completed()
        } else {
          this.refetch()
        }
      }
    )
  }

  componentDidMount() {

    //console.log('!!!!!!!!!!!!hud componentDidMount!!!!!!!!!!!!!!');

    this.acceptMouseEvents();
    window.addEventListener('resize', this.updateWindowDimensions);
    document.addEventListener('keydown', this.takeKeyPress.bind(this));

    /* #region Tiller Device IPC handler Assignments */
    electron.ipcRenderer.on(InputAction.Touch, (event, message) => {
      if (this.isOnboarding()) { 
        this.onboardingRef.handleOnboardingTouch(this.handleTouch);
      } else { this.handleTouch() }
    });

    electron.ipcRenderer.on(InputAction.Release, (event, message) => {
      this.handleRelease();
    });

    electron.ipcRenderer.on(InputAction.Tap, (event, message) => { 
      if (this.isOnboarding()) { 
        this.onboardingRef.handleOnboardingTap(this.handleSingleTap);
      } else { this.handleSingleTap() }
    });

    electron.ipcRenderer.on(InputAction.DoubleTap, (event, message) => { 
      if (this.isOnboarding()) { 
        this.onboardingRef.handleOnboardingDoubleTap(this.handleDoubleTap);
      } else { this.handleDoubleTap() }
    });

    electron.ipcRenderer.on(InputAction.TripleTap, (event, message) => { 
      if (this.isOnboarding()) { 
        //this.onboardingRef.handleOnboardingDoubleTap(this.handleDoubleTap);
      } else { this.handleTripleTap() }
    });

    electron.ipcRenderer.on(InputAction.Clockwise, (event, message) => { 
      if (this.isOnboarding()) { 
        this.onboardingRef.handleOnboardingClockwise(this.handleClockwise, message);
      } else { this.handleClockwise(message) }
    });

    electron.ipcRenderer.on(InputAction.Anticlockwise, (event, message) => {
      if (this.isOnboarding()) { 
        this.onboardingRef.handleOnboardingAntiClockwise(this.handleAntiClockwise, message);
      } else { this.handleAntiClockwise(message) }
    });

    electron.ipcRenderer.on(InputAction.Up, (event, message) => { this.handleKeyUp(event) })
    electron.ipcRenderer.on(InputAction.Down, (event, message) => { this.handleKeyDown(event) })
    electron.ipcRenderer.on(InputAction.Enter, (event, message) => { this.handleKeyEnter() });
    electron.ipcRenderer.on(InputAction.Escape, (event, message) => { this.handleKeyEscape() });
    electron.ipcRenderer.on(InputAction.AnyKey, (event, message) => { this.handleKeyAnyKey() })

    /* #endregion */

    /* #region Other Hud IPC Assignments */

    /* Request to update Hud data after changes in admin */
    electron.ipcRenderer.on('hud-update', (event, message) => {

      const errorMsg : ?string = message

      if(errorMsg){
        console.log('There was an error with your request: ' + errorMsg)
      }

      
      //update LED
      const runningTimerInfo = getRunningTimerInfo(this.state.timersFlat);

      //console.log('runningTimerInfo 199', runningTimerInfo);
      IPCCentre.sendReadyToUpdateTimerStore(runningTimerInfo);

      this.refetch(errorMsg);
    });

    electron.ipcRenderer.on('hud-did-show', (event, message) => { 
      //update LED
      const runningTimerInfo = getRunningTimerInfo(this.state.timersFlat);

      //console.log('runningTimerInfo 209', runningTimerInfo);
      IPCCentre.sendReadyToUpdateTimerStore(runningTimerInfo);

      this.refetch();
    });

    var _this = this;

    electron.ipcRenderer.on('hud-did-show-from-tray', (event, message) => { 
      if (!this.state.hudVisible) {
        this.moveListAbsolute(_this.runningTimerIndex);
      }
      this.setState({ hudVisible: true});
      //this.focusTextInput();
      this.setAcceptTaps(true);
    });

    electron.ipcRenderer.on('hud-did-show-from-admin', (event, message) => { 
      if (!this.state.hudVisible) {
        this.moveListAbsolute(_this.runningTimerIndex);
      }
      this.setState({ hudVisible: true});
      //this.focusTextInput();
      this.setAcceptTaps(true);
    });

    electron.ipcRenderer.on('hud-will-blur', (event, message) => { 
      this.setState({hudVisible: false});
      this.setAcceptTaps(false);
    });

    electron.ipcRenderer.on('replay-onboarding-redraw', (event, message) => { 
      const onboarding = (message === 'true');
      //console.log('replay-onboarding-redraw: ' + onboarding);

      this.setState({
        onboardingStep: 0,
        onboarding: onboarding
      })
    });

    /* #endregion */
    
    /* #region Inisitalise Hud states after component mount */

    //this will update the LED on main
    const runningTimerInfo = getRunningTimerInfo(this.state.timersFlatSearched);
    IPCCentre.sendReadyToUpdateTimerStore(runningTimerInfo);

    //this updates the current running timer
    this.setRunningTimerIndexFromFlatTimers(this.state.timersFlatSearched)

    // collapse detail view
    this.collapse();

    //set window height state
    this.updateWindowDimensions();

    /* #endregion */

    //show the test overlay
    this.setTestStates()
  }

  componentWillUnmount = () => {
    window.removeEventListener('resize', this.updateWindowDimensions);
    //document.removeEventListener('keydown', this.takeKeyPress.bind(this));
  }

  acceptMouseEvents = () => {
    let win = electron.remote.getCurrentWindow();
    win.setIgnoreMouseEvents(false);
  }

  updateWindowDimensions = () => {
    this.setState({ windowHeight: window.innerHeight });
  }

  takeBlurRequest = () => {
    clearTimeout(this.acceptTapsTimer);
    this.setAcceptTaps(false);
    this.setState({
      hudVisible: false,
      refreshedTimers: false
    });
    IPCCentre.sendBlurHudRequest();
  }

  takeKeyPress(e) {

    //e.preventDefault();
    
    if (this.state.timerDetailOpen) return; // || this.state.editMode ) {
    if(e.keyCode === 9 || e.keyCode === 38 || e.keyCode === 40) e.preventDefault();

    this.lastKeyPressed = e;
    this.lastSearchTerm = this.state.searchTerm;
    IPCCentre.sendKeypress(e.keyCode);
    
  }

  isOnboarding = () => {
    return this.state.onboarding;
  }

  /* #region Running Timer State Methods */
  getRunningTimerIndex = (flatTimers) => {
    let runningTimerIndex = getIndexOfCurrentRunningTimer(flatTimers)
    if(runningTimerIndex >= 0){
      runningTimerIndex
    } else {
      return null
    }
  }
  
  setRunningTimerIndexFromFlatTimers = (flatTimers) => {
    let runningTimerIndex = getIndexOfCurrentRunningTimer(flatTimers)
    if(runningTimerIndex >= 0){
      this.setRunningTimerIndex(runningTimerIndex);
    } else {
      this.setRunningTimerIndex(null);
    }
  }

  setRunningTimerIndex = (index) => {
    this.runningTimerIndex = index;
  }

  /* #endregion */


  /* Refresh and Refetch */
  refetch = (errorMsg) => {

    //console.log('refetch in hud', error);

    const args = getHudTimersQueryArguments();

    const refetchArgs = {
      start: args.startString,
      end: args.endString,
      isArchived: args.isArchived
    }
      
    this.props.relay.refetch(refetchArgs, null, () => { 
      this.refreshAfterRefetch(errorMsg)
    }, { force: true }
    );
  }

  refreshAfterRefetch = (errorMsg) => {
    

    let flatTimers = getFlatTimersWithParentPaths(this.props.viewer.timers, false) 
    let flatSearchedTimers = this.getTimersFlatSearched(getFlatTimersWithParentPaths(this.props.viewer.timers, false), this.state.searchTerm) 


    let runningTimerIndex = getIndexOfCurrentRunningTimer(flatSearchedTimers)
    if(runningTimerIndex >= 0){
      this.setRunningTimerIndex(runningTimerIndex);
    } else {
      this.setRunningTimerIndex(null);
    }

    if(errorMsg){
      console.log("errorMsg from Tiller API: ")
      console.log(errorMsg)

      this.closeAnyPendingTimers(this.state.timersFlatSearched); 

      this.setState({
        timersFlat: flatTimers,
        timersFlatSearched: flatSearchedTimers,
        timersTree: getTimerTreeData(this.props.viewer.timers, false, undefined),
        refreshedTimers: true,
        errorStatusMessage: errorMsg
      }, () => {
        setTimeout( function() {
            console.log('hud error status: hiding after timeout')
            this.setState({
              errorStatusMessage: null
            })
        }.bind(this), Config.getErrorStatusLingerInterval());
      })

    } else {
      this.setState({
        timersFlat: flatTimers,
        timersFlatSearched: flatSearchedTimers,
        timersTree: getTimerTreeData(this.props.viewer.timers, false, undefined),
        refreshedTimers: true
      })
    }

    this.stopPendingTimer()
    this.setTestStates()
  }

  /* Pending Timer Functions */

  startPendingTimer = (timerId, startTimeString) => {
    this.setState({
      timerIdPending: timerId,
      startTimeStringPending: startTimeString,
      endTimeStringPending: null
    })
  }

  stopPendingTimer = () => {
    this.setState({
      timerIdPending: null,
      startTimeStringPending: null,
      endTimeStringPending: null
    })
  }

  closePendingTimeslot = (runningTimeslot) => {
    const endTimeString = getNowISOString() //now
    this.setState({
      timerIdPending: runningTimeslot.timerId,
      startTimeStringPending: null,
      endTimeStringPending: endTimeString
    })
  }

  closeAnyPendingTimers = (flatTimers) => {

    _.forEach(flatTimers, timer => {
        const runningTimeslot = getRunningTimeslot(timer);
        if (runningTimeslot){  
          this.closePendingTimeslot(runningTimeslot);
        } 
    })
  }

  isAnyPendingTimerActive = () : Bool => {
    if(this.state.timerIdPending == null){
      return false
    } else {
      return true
    }
  }


  /* ---
    Timer functions
  */ 
  closeTimeslot = (runningTimeslot) => {

    const endTimeString = getNowISOString() //now
    updateAndCloseTimeslot(runningTimeslot, endTimeString, this.refetch)
    this.closePendingTimeslot(runningTimeslot)
  }


  startStopTimer = (selectedTimerIndex) => {

    //console.log('startStopTimer');

    if(this.isAnyPendingTimerActive()){
      console.log("Can't start or stop any other time while pending timer is active")

      this.setState({
        errorStatusMessage: "Prev action pending"
      }, () => {
        setTimeout( function() {
            console.log('hud error status: hiding after timeout')
            this.setState({
              errorStatusMessage: null
            })
        }.bind(this), Config.getErrorStatusLingerInterval());
      })

    } else {
      const selectedTimer = this.state.timersFlatSearched[selectedTimerIndex];

      if (selectedTimer){
  
        const runningTimeslot = getRunningTimeslot(selectedTimer);
        if (runningTimeslot){
  
          /* STOPPING */
          this.closeTimeslot(runningTimeslot);
          IPCCentre.sendTimerStoppedFromHud();
          this.setRunningTimerIndex(null);
  
        } else {
  
          /* STARTING */
          const selectedTimerId = selectedTimer.id;
          if (this.state.timerIdPending !== selectedTimerId){ //only start the timer if it's not pending a start already
  
            //but before we start any, let's close any pending first
            const startTimeString =  getNowISOString() //now
  
            //1. Close pending timers
            this.closeAnyPendingTimers(this.state.timersFlatSearched); 
            //2. create timeslot in server
            createTimeslotForNow(selectedTimerId, startTimeString, this.refetch) 
            //3. Start pending timer while we wait for server response
            this.startPendingTimer(selectedTimerId, startTimeString) 
            //this.setRunningTimerIndex(selectedTimerIndex);
            
          } else {
            console.log('Preventing start because a pending timer is already started')
          }
          
        }
      }
    }

    
  }

  /* ---
    Mouse
  */

  handleMouseTimerClick = (timerIndex) => {
    this.setSelectedTimerIndex(timerIndex);
    this.handleTap();
  }

  startListeningForMouseWheel = () => {
    this.mouseWheelListener = mouseWheel(this.hudRef, (dx, dy) => {
      if (this.state.timerDetailOpen || this.state.editMode || this.isOnboarding() ) { return }
      if (dy > 0) {
        this.handleClockwise(dy/2);
      } else {
        this.handleAntiClockwise(-dy/2);
      }
    });
  }

  stopListeningForMouseWheel = () => {
    this.hudRef.removeEventListener('wheel', this.mouseWheelListener);
  }

  /* ---
    Tiller device Handlers
  */ 
  handleTouch = () => {

    this.makeInterfaceTouchAppropriate();

    if (this.isOnboarding() && this.onboardingStep == 12) {
      this.setAcceptTaps(false);
    }

    if (!this.state.hudVisible) {

      if (this.runningTimerIndex != null) {
        this.moveListAbsolute(this.runningTimerIndex);
      }

      //this.focusTextInput();

      this.setState({ 
        hudVisible: true, 
        refreshedTimers: false 
      });
    }

    if (!this.acceptTaps) {
      this.setAcceptTaps(true);
    }
  }

  setAcceptTaps = (acceptTaps) => {
    this.acceptTapsTimer = setTimeout(() => {
      this.acceptTaps = acceptTaps
    }, 500);
  }

  handleRelease = () => {
    //console.log('Release', this.listScrollPosition, this.selectedTimerIndex);

    this.touchIndicatorRef.current.style.opacity = 0;
    //this.touchIndicatorRef.current.className = "lr-c-hud__touch-indicator";

    clearTimeout(this.lockHudVisibilityTimer);

    if (this.state.timerDetailOpen) {
      return;
    }

    this.listSnapTimes = {
      start: performance.now(),
      elapsed: 0,
      total: 320
    };

    this.listSnapPositionStart = this.listScrollPosition;
    this.listSnapPositionDiff = this.listScrollPosition - this.timerHeightPx * Math.round(this.listScrollPosition / this.timerHeightPx);

    this.setSelectedTimerIndexByScrollPosition(this.listScrollPosition);

    requestAnimationFrame(this.snapTimerList);
  }

  handleClockwise = (increment) => {
    //console.log('handleClockwise', this.listScrollPosition, this.selectedTimerIndex);

    if (this.state.timerDetailOpen || this.state.editMode) {
      return;
    }
    
    this.moveListUp(increment);
  }

  handleAntiClockwise = (increment) => {

    if (this.state.timerDetailOpen || this.state.editMode) {
      return;
    }

    this.moveListDown(increment);
  }

  handleTap = (e) => {

    if (e) {
      e.stopPropagation();
    }
    
    /*if (this.state.editMode) {
      return;
    }*/

    this.tapCount++;
    if (this.tapCount === 1) {
        this.singleTapTimer = setTimeout(this.handleSingleTap, 320);
    } else if (this.tapCount === 2) {
        clearTimeout(this.singleTapTimer);
        this.handleDoubleTap();
    }
  }

  handleSingleTap = () => {

    this.tapCount = 0;

    if (this.state.editMode && this.createTimerListItem) {
      this.handleCreateTimerItem();
      return;
    }

    if (this.state.editMode) {
      return;
    }

    if (this.state.timerDetailOpen){
      return;
    } 
    
    if (!this.acceptTaps) {
      return;
    }
    
    if (this.createTimerListItem && (this.selectedTimerIndex === 0)) {
      this.handleCreateTimerItem();
      return;
    }

    /*if (this.selectedTimerIndex == -1) {
      console.log('tap on settings');
      this.handleClickViewSettings();
      return;
    }

    if (this.selectedTimerIndex == -2) {
      console.log('tap on reports');
      this.handleClickViewReports();
      return;
    }

    if (this.selectedTimerIndex == -3) {
      console.log('tap on edit timers');
      this.handleClickEditTimers();
      return;
    }*/

    this.startStopTimer(this.selectedTimerIndex);

  }

  handleDoubleTap = () => {
    //console.log('handleDoubleTap', this.listScrollPosition, this.selectedTimerIndex);

    if (!this.acceptTaps) {
      return;
    }

    if (this.state.editMode) {
      this.hideEditTimers();
      return;
    }
    
    if (this.createTimerListItem && (this.selectedTimerIndex === 0)) {
      console.log('handleDoubltTap on create timer item');
      return;
    }

    /*if (this.selectedTimerIndex == -1) {
      console.log('doubletap on settings');
      this.handleClickViewSettings();
      return;
    }

    if (this.selectedTimerIndex == -2) {
      console.log('doubletap on reports');
      this.handleClickViewReports();
      return;
    }

    if (this.selectedTimerIndex == -3) {
      console.log('doubletap on edit timers');
      this.handleClickEditTimers();
      return;
    }*/

    this.tapCount = 0;
    this.toggle();
  }

  handleTripleTap = () => {
    //console.log('handleTripleTap');
    //this.handleClickViewReports();
  }
  
  /* ---
    Edit Timers Screen Display
  */

  setOnboardingFinished = () => {
    
    IPCCentre.sendSyncSetOnboarding(false);

    this.setState({
      hudVisible: true,
      onboarding: false,
      refreshedTimers: false 
    });
  }

  handleClickEditTimers = () => {
    this.moveListAbsolute(0);
    this.setRunningTimerIndex(null);
    this.showEditTimers();
  }
  
  showEditTimers = () => {

    if (this.isOnboarding() && this.state.onboardingStep === 22) { 
      this.setOnboardingStep(this.state.onboardingStep + 1);
    }

    this.setState({
      editMode: true,
      refreshedTimers: false 
    });

    this.blurTextInput();

  }

  hideEditTimers = () => {

    if (this.isOnboarding() && this.state.onboardingStep === 23) {
      this.setOnboardingStep(this.state.onboardingStep + 1);
    }

    this.setState({
      editMode: false,
      refreshedTimers: false 
    });

    //this.focusTextInput();

  }


  /* ---
    Keyboard controls
  */ 

  handleKeyUp = (e) => {
    console.log('handleKeyUp', e);

    if (this.state.timerDetailOpen) return;
    this.makeInterfaceTouchAppropriate();
    //this.blurTextInput();
    //this.focusTextInput();
    this.moveListSnapUp();
  }

  handleKeyDown = (e) => {
    console.log('handleKeyDown', e);
    
    if (this.state.timerDetailOpen) return;
    this.makeInterfaceTouchAppropriate();
    //this.blurTextInput();
    //this.focusTextInput();
    this.moveListSnapDown();
  }

  makeInterfaceTouchAppropriate = () => {

    //this.touchIndicatorRef.current.className = "lr-c-hud__touch-indicator lr-c-hud__touch-indicator--is-touched";
    this.touchIndicatorRef.current.style.opacity = 1;

    if (this.touchIndicatorCodeRef.current.childNodes.length > 0) {
      this.touchIndicatorCodeRef.current.removeChild(this.touchIndicatorCodeRef.current.childNodes[0]);
    }

    this.touchIndicatorCodeRef.current.insertAdjacentHTML(
      'afterbegin',
      `<style>
        .lr-c-hud__position:hover .lr-c-hud__foregroundtimers {
          opacity: 1;
          visibility: visible;
        }
        .lr-c-hud__timers__list__item:hover {
          color: rgba(24, 24, 24, 0.4);
          background: transparent;
          border: none;
        }
        .lr-c-hud__timers__list__item:hover .lr-c-hud__timer_indicator {
          opacity: 0;
        }
        .lr-c-hud__timers__list__item:hover .lr-c-hud__timer_indicator.lr-is-timing {
          opacity: 1;
        }
        .lr-c-hud__position:hover .lr-c-hud__foregroundtimers .lr-c-hud__timers__list__item:hover {
          color: #262626;
        }
        .lr-c-hud, .lr-c-hud * {
          cursor: none;
        }
        .lr-c-hud__nav.lr-c-hud__nav--scrolled {
          opacity: 0;
        }
      </style>`
    );

  }
  
  handleKeyEnter = () => {
    console.log('handleKeyEnter');

    if (this.state.timerDetailOpen) {
      return;
    }

    if (this.state.editMode) {
      console.log('enter in editMode');

      if (this.state.searchInputInFocus) {
        console.log('searchInputInFocus');
        if (this.createTimerListItem) {
          this.handleCreateTimerItem();
          return;
        }
      }
    }

    this.handleTouch();
    this.handleTap();

  }
  
  handleKeyEscape = () => {
    //console.log('handleKeyEscape');

    if (this.isOnboarding()) {
      return;
    }

    if (this.state.timerDetailOpen) {
      this.toggle();
      return;
    }
    
    if (this.state.editMode) {
      this.setState({
        editMode: false
      });
      return;
    }

    this.setState({
      hudVisible: false,
      refreshedTimers: false 
    });

    this.setAcceptTaps(false);
    this.takeBlurRequest();

  }

  onFocusTextInput = () => {
    //console.log('onFocusTextInput');

    if(this.searchInputRef.current !== null) {
      this.searchInputRef.current.focus();
      this.setState({
        searchInputInFocus: true
      });
    }
  
    this.setHudNavMode();
  }

  focusTextInput = () => {
    //console.log('focusTextInput', this.state.timerDetailOpen, this.searchInputRef.current);
    if (this.state.timerDetailOpen) {
      this.blurTextInput();
    }

    this.searchInputRef.current.focus();
  }

  onBlurTextInput = () => {
    //console.log('onBlurTextInput');
    this.setState({ searchInputInFocus: false });
  }

  blurTextInput = () => {
    //console.log('blurTextInput');
    this.searchInputRef.current.blur();
  }
  
  /* ---
    List behaviours and navigation
  */ 
  

  moveListUp = (increment) => {
    //console.log('moveListUp');
    if (this.listScrollPosition <= -1 * this.timerHeightPx * (this.state.timersFlatSearched.length - 1)) {
      this.moveListAbsolute(this.state.timersFlatSearched.length - 1);
      return;
    }
    this.moveList(-1 * increment);
  }

  moveListDown = (increment) => {


    if (this.listScrollPosition >= 0) {
      this.moveListAbsolute(0);
      //this.listScrollPosition = 200;
      return;
    }

    this.moveList(increment);

  }

  moveList = (increment) => {
    //console.log('moveList', this.listScrollPosition);
    this.listScrollPosition = this.listScrollPosition + (2 * increment);
    this.backgroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
    this.foregroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
    this.setHudNavMode();
  }

  moveListAbsolute = (position) => {
    if (position != null) {
      this.listScrollPosition = -1 * position * this.timerHeightPx;
      this.backgroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
      this.foregroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
      this.setSelectedTimerIndexByScrollPosition(this.listScrollPosition);
      this.setHudNavMode();
    }
  }

  moveListSnapUp = () => {
    if (this.listScrollPosition + this.timerHeightPx > 0 ) {
      return;
    }

    this.listScrollPosition = this.listScrollPosition + this.timerHeightPx;
    this.setSelectedTimerIndexByScrollPosition(this.listScrollPosition);

    window.requestAnimationFrame(() => {
      this.backgroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
      this.foregroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
      this.setHudNavMode();
    });
  }

  moveListSnapDown = () => {
    if (this.listScrollPosition <= -1 * this.timerHeightPx * (this.state.timersFlatSearched.length - 1)) {
      return;
    }

    this.listScrollPosition = this.listScrollPosition - this.timerHeightPx;
    this.setSelectedTimerIndexByScrollPosition(this.listScrollPosition);
    window.requestAnimationFrame(() => {
      this.backgroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
      this.foregroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
      this.setHudNavMode();
    });
  }

  setHudNavMode = () => {
    //console.log('setHudNavMode', this.hudNavRef.current);

    if (this.hudNavRef.current) {
      if (this.state.searchTerm.length > 0 && this.listScrollPosition < -160) {
        this.hudNavRef.current.className = "lr-c-hud__nav lr-c-hud__nav--scrolled lr-c-hud__nav--scrolled--visible";
        //this.navEditRef.current.style.transform     = `translateY(${ 0 }px)`;
        //this.navReportsRef.current.style.transform  = `translateY(${ 0 }px)`;
        //this.navSettingsRef.current.style.transform = `translateY(${ 0 }px)`;
        return;
      }
  
      if (this.listScrollPosition < -160) {
        this.hudNavRef.current.className = "lr-c-hud__nav lr-c-hud__nav--scrolled";
        //this.navEditRef.current.style.transform     = `translateY(${ 0 }px)`;
        //this.navReportsRef.current.style.transform  = `translateY(${ 0 }px)`;
        //this.navSettingsRef.current.style.transform = `translateY(${ 0 }px)`;
        return;
      }
  
      this.hudNavRef.current.className = "lr-c-hud__nav";  

    }
    
  }

  getProgress = ({ start, elapsed, total }) => {
    return Math.min(elapsed / total, 1);
  }

  easeOut = ( progress ) => {
    return Math.pow(--progress, 5) + 1;
  }

  snapTimerList = () => {

    //console.log('snapTimerList');

    this.listSnapTimes.elapsed = performance.now() - this.listSnapTimes.start;

    const progress = this.getProgress(this.listSnapTimes);
    const easing = this.easeOut(progress);

    this.listScrollPosition = this.listSnapPositionStart - easing * this.listSnapPositionDiff;
    
    this.backgroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
    this.foregroundTimersListRef.style.transform = `translateY(${this.listScrollPosition}px)`;
    this.setHudNavMode();

    if (progress < 1) requestAnimationFrame(this.snapTimerList);
  }

  collapse = () => {
    if (!this.state.timerDetailOpen) {
      return;
    }
    this.setState({ 
      timerDetailOpen: false,
      refreshedTimers: false 
    });
    //this.foregroundTimersRef.style.transform = `scale(1, 0) translateY(0px)`;
    //this.focusTextInput();
    this.startListeningForMouseWheel();
  }
 

  expand = () => {
    if (this.state.timerDetailOpen) {
      return;
    }
    this.foregroundTimersRef.style.transform = `scale(1, 1) translateY(0px)`;
    this.stopListeningForMouseWheel();

    track('timer detail opened')
    this.setState({
      timerDetailOpen: true,
      refreshedTimers: false 
    });
  }

  toggle = () => {
    if (this.state.timerDetailOpen) {
      this.collapse();
      return;
    }

    // Avoid toggle animation if there's no timers in list
    if (this.state.timersFlatSearched.length <= 0) return;

    this.moveListAbsolute(this.selectedTimerIndex);
    this.blurTextInput();
    this.expand();
  }

  /* 
      Sets the selected index as the user either when:
        1. Scrolls up and down with the Tiller device
        2. Arrows up and down with the keyboard
  */
  setSelectedTimerIndexByScrollPosition = (listScrollPosition) => {

    //console.log('setSelectedTimerIndexByScrollPosition', listScrollPosition);

    let negativeIndexDetector = 1;

    if (listScrollPosition > 0) {
      negativeIndexDetector = -1
    }
    
    let itemIndexInListDecimal = Math.abs(listScrollPosition) / this.timerHeightPx;
    let itemIndexInList = negativeIndexDetector * Math.round(itemIndexInListDecimal);

    this.selectedTimerIndex = itemIndexInList;
    this.setTestStates(this.state.mouseX, this.state.mouseY)
  }

  setSelectedTimerIndex = (timerIndex) => {
    this.selectedTimerIndex = timerIndex;
  }

  setOnboardingStep = (onboardingStep) => {
    this.setState({
      onboardingStep: onboardingStep,
      refreshedTimers: false 
    })
  }

  handleKeyAnyKey = () => {
    // console.log('handleKeyAnyKey');

    if (this.isOnboarding() || this.state.timerDetailOpen || !this.state.hudVisible) {

      return;

    } else {

      if (this.lastKeyPressed.keyCode === 9) {                                                    // TAB Key

        if( this.state.editMode && !this.state.searchInputInFocus) return;

        //console.log('handleKeyAnyKey TABAROO');
        let searchTerm = this.state.searchTerm.slice();
        let searchTermIndex = searchTerm.length - 1;
        console.log('TAB key pressed', searchTerm[searchTermIndex]);
        //this.focusTextInput();

        if (searchTerm[searchTermIndex] === "" || searchTerm[searchTermIndex] === undefined) return;
        if (searchTerm.length == 3) return;
        searchTerm.push("");
        this.handleSearchInputChange(searchTerm);

      } else if (this.lastKeyPressed.keyCode === 8) {                                             // Backspace Key

        if( this.state.editMode && !this.state.searchInputInFocus) return;

        let searchTerm = this.state.searchTerm.slice();
        let lastSearchTerm = this.lastSearchTerm.slice();
        //console.log('Backspace key pressed', searchTerm, lastSearchTerm);
        let searchTermIndex = searchTerm.length - 1;
        let lastSearchTermIndex = lastSearchTerm.length - 1;

        if (this.state.searchInputInFocus) {

          if (searchTerm.length === 1 && searchTerm[searchTermIndex] === "") {

            //console.log('backspace pressed 1');
            //this.blurTextInput();
            searchTerm.pop();
            this.handleSearchInputChange(searchTerm);
            this.setHudNavMode();

          } else if (lastSearchTerm[lastSearchTermIndex] == "") {

            //console.log('backspace pressed 2');
            searchTerm.pop();
            this.handleSearchInputChange(searchTerm);
            this.focusTextInput();

          }

        } else {

          if (searchTerm.length === 1 && searchTerm[searchTermIndex] === "") {
            //console.log('backspace pressed 3');
            searchTerm.pop();
            this.handleSearchInputChange(searchTerm);
            this.setHudNavMode();
            return;

          } else if (lastSearchTerm[lastSearchTermIndex] === "") {
            //console.log('backspace pressed 4');
            searchTerm.pop();
            this.handleSearchInputChange(searchTerm);
            this.focusTextInput();
            return;

          } else {
            // console.log('backspace pressed 5');
            if (searchTerm[searchTermIndex] !== null) {
              let searchTermStringLength = searchTerm[searchTermIndex].length;
              let newSearchTerm = searchTerm[searchTermIndex].substr(0, searchTermStringLength - 1);
              searchTerm[searchTermIndex] = newSearchTerm;
              this.handleSearchInputChange(searchTerm);
              this.focusTextInput();
              return;
            }

          }
  
        }

      } else if ((this.lastKeyPressed.keyCode >= 48 && this.lastKeyPressed.keyCode <= 57) ||
        (this.lastKeyPressed.keyCode >= 65 && this.lastKeyPressed.keyCode <= 90)) {              // Alphanumeric Key
        if( this.state.editMode && !this.state.searchInputInFocus) return;
        //console.log('alphanumeric key press', this.state.searchInputInFocus);
        this.handleTouch();

        if (!this.state.searchInputInFocus) {
          //console.log('metaKey', this.lastKeyPressed.metaKey);
          let inputTerm = this.lastKeyPressed.key;
          if (this.lastKeyPressed.metaKey || this.lastKeyPressed.ctrlKey) inputTerm = "";
          let searchTermIndex = this.state.searchTerm.length - 1;
          if (searchTermIndex < 0) searchTermIndex = 0;
          let searchTerm = this.state.searchTerm.slice();
          let previousSearchTerm = searchTerm[searchTermIndex];
          if (!previousSearchTerm) previousSearchTerm = "";
          searchTerm[searchTermIndex] = previousSearchTerm + inputTerm;
          this.handleSearchInputChange(searchTerm);
          this.focusTextInput();
        }
      }

      if (this.state.timersFlatSearched.length == 1 || !this.createTimerListItem) {
        this.moveListAbsolute(0);
      } else {
        this.moveListAbsolute(1);
      }
    
    }
  }

  handleSearchInputChange = (searchTerm) => {

    console.log('handleSearchInputChange', searchTerm);
    const flatTimersWithParentPaths = getFlatTimersWithParentPaths(this.props.viewer.timers, false);
    const timersFlatSearched = this.getTimersFlatSearched(flatTimersWithParentPaths, searchTerm);
    const searchedTimersFullPathIds = this.getSearchedTimersFullPathIds(timersFlatSearched, searchTerm);

    //console.log('handleSearchInputChange', searchTerm, timersFlatSearched, searchedTimersFullPathIds);

    this.setState({
      searchTerm: searchTerm,
      timersFlatSearched: timersFlatSearched,
      searchedTimersFullPathIds: searchedTimersFullPathIds
    });

  }

  getSearchedTimersFullPathIds = (timersFlatSearched, searchTerm) => {
    //console.log('GETSEARCHEDTIMERSFULLPATHIDS', timersFlatSearched, searchTerm, searchTerm.length);
    var searchedTimersFullPathIds = [];
    if (searchTerm.length === 0) return searchedTimersFullPathIds

    // For each item
    for(var i = 0; i < timersFlatSearched.length; i++) {
      //1. Get the item's array
      searchedTimersFullPathIds.push(timersFlatSearched[i].id);
      //console.log(timersFlatSearched[i].title);

      //2. Get each parent item's id
      if (timersFlatSearched[i].parents) {
        for (var j = 0; j < timersFlatSearched[i].parents.length; j++) {
          searchedTimersFullPathIds.push(timersFlatSearched[i].parents[j].id);
          //console.log(timersFlatSearched[i].parents[j].title);
        }
      }

      //3. Get each child item's id
      if (timersFlatSearched[i].children) {
        for (var k = 0; k < timersFlatSearched[i].children.length; k++) {
          searchedTimersFullPathIds.push(timersFlatSearched[i].children[k].id);
          //console.log(timersFlatSearched[i].children[k].title);
        }
      }
    }

    // return with removed duplicates
    return _.uniq(searchedTimersFullPathIds);
  }

  getTimersFlatSearched = (timersFlat, searchTerm) => {
    let timersTree = getTimerTreeData(this.props.viewer.timers, false, undefined);
    let timersTreeSearched = null;
    let timersFlatSearched = null;
    let timersFlatSearchedWithoutUntrackables = null;

    this.hasExactMatch = false;

    if (searchTerm.length === 1 || searchTerm[1] === "") {

      console.log('searchTerm length 1');

      timersFlatSearched = timersFlat.filter((timerFlat) => {
        if (timerFlat.parentPath.length > 0) {
          if (  (timerFlat.parentPath.toUpperCase().indexOf(searchTerm[0].toUpperCase()) > -1) ||
                (timerFlat.name.toUpperCase().indexOf(searchTerm[0].toUpperCase()) > -1)
              ) {
            return timerFlat;
          }
        } else if (timerFlat.name.length > 0) {
          if (timerFlat.name.toUpperCase() === searchTerm[0].toUpperCase()) {
            this.hasExactMatch = true;
            return timerFlat;
          }
          if (timerFlat.name.toUpperCase().indexOf(searchTerm[0].toUpperCase()) > -1) {
            return timerFlat;
          }
        }
      });

      timersFlatSearchedWithoutUntrackables = timersFlatSearched.filter((timerFlat) => {
        if (timerFlat.providerEntityType === null || timerFlat.providerEntityType === "Task") {
          return timerFlat;
        }
      });

      //console.log('timersFlatSearched', timersFlatSearched);

      return this.appendCreateItem( timersTree, timersFlatSearchedWithoutUntrackables, searchTerm, this.hasExactMatch );

    }

    if (searchTerm.length === 2 || searchTerm[2] === "") {

      console.log('searchTerm length 2');

      let timersTreePruned = timersTree.filter((timer) => {
        if (timer.name.toUpperCase() === searchTerm[0].toUpperCase()) {
          return timer;
        }
      });

      let timersFlatPruned = getFlatTimersFromTimerTree(timersTreePruned, false);
      let timersFlatPrunedWithParents = getFlatTimersWithParentPaths(timersFlatPruned, false);

      console.log('searchTerm length 2 A');

      timersFlatSearched = timersFlatPrunedWithParents.filter((timerFlatPrunedWithParents) => {

        console.log('searchTerm length 2 A A');

        if (timerFlatPrunedWithParents.parents.length > 1) {
          if (timerFlatPrunedWithParents.parents[1].name.toUpperCase().indexOf(searchTerm[1].toUpperCase()) > -1) {
            return timerFlatPrunedWithParents;
          }
        }

        console.log('searchTerm length 2 A B');

        if (timerFlatPrunedWithParents.parents.length > 0) {
          if (timerFlatPrunedWithParents.name.toUpperCase() === searchTerm[1].toUpperCase()) {
            this.hasExactMatch = true;
            return timerFlatPrunedWithParents;
          }
          if (timerFlatPrunedWithParents.name.toUpperCase().indexOf(searchTerm[1].toUpperCase()) > -1) {
            return timerFlatPrunedWithParents;
          }
        }

        console.log('searchTerm length 2 A C');

        if (timerFlatPrunedWithParents.parents.length === 0) {

          if (searchTerm[1] == "") {
            this.hasExactMatch = true;
            return timerFlatPrunedWithParents;
          }
          
        }

        console.log('searchTerm length 2 A D');

      });

      console.log('searchTerm length 2 B');

      timersFlatSearchedWithoutUntrackables = timersFlatSearched.filter((timerFlat) => {
        if (timerFlat.providerEntityType === null || timerFlat.providerEntityType === "Task") {
          return timerFlat;
        }
      });

      console.log('searchTerm length 2 C');

      return this.appendCreateItem( timersTree, timersFlatSearchedWithoutUntrackables, searchTerm, this.hasExactMatch );

    }

    if (searchTerm.length === 3) {

      console.log('searchTerm length 3');

      timersFlatSearched = timersFlat.filter((timerFlat) => {
        if (timerFlat.parents.length === 2) {
          if (timerFlat.parents[0].hasOwnProperty("name") && timerFlat.parents[1].hasOwnProperty("name")) {
            if (timerFlat.parents[0].name.length > 0 && timerFlat.parents[1].name.length > 0 ) {
              if (  (timerFlat.parents[0].name.toUpperCase() === searchTerm[0].toUpperCase()) &&
                    (timerFlat.parents[1].name.toUpperCase() === searchTerm[1].toUpperCase()) &&
                    (timerFlat.name.toUpperCase() === searchTerm[2].toUpperCase())
                  ) {
                this.hasExactMatch = true;
                return timerFlat;
              }
              if (  (timerFlat.parents[0].name.toUpperCase() === searchTerm[0].toUpperCase()) &&
                    (timerFlat.parents[1].name.toUpperCase() === searchTerm[1].toUpperCase()) &&
                    (timerFlat.name.toUpperCase().indexOf(searchTerm[2].toUpperCase()) > -1)
                  ) {
                return timerFlat;
              }
            }
          }
        }
      });

      timersFlatSearchedWithoutUntrackables = timersFlatSearched.filter((timerFlat) => {
        if (timerFlat.providerEntityType === null || timerFlat.providerEntityType === "Task") {
          return timerFlat;
        }
      });

      //console.log('timersFlatSearched', timersFlatSearched);

      return this.appendCreateItem( timersTree, timersFlatSearchedWithoutUntrackables, searchTerm, this.hasExactMatch );

    }
    
    //console.log('just returning timersFlat');
    timersFlatSearched = timersFlat.filter((timerFlat) => {
      if (timerFlat.isVisibleInHud) {
        return timerFlat;
      }
    });
    //this.moveListAbsolute(0);

    return timersFlatSearched;
    //return this.appendCreateItem( timersFlatSearched, searchTerm, this.hasExactMatch );

  }

  appendCreateItem = ( timersTree, timersList, searchTerm, hasExactMatch ) => {

    console.log('appendCreateItem start', this.hasExactMatch)

    let grandParentName = "";
    let grandParentId = null;

    let parentName = "";
    let parentId = null;

    let hadParentMatch = false;

    let name = "[Create]";

    if (searchTerm.length === 1 || searchTerm[1] === "") {
      console.log('appendCreateItem searchTerm length is 1', searchTerm[0]);
      name = searchTerm[0];
    }
    
    else if (searchTerm.length === 2 || searchTerm[2] === "") {
      console.log('appendCreateItem searchTerm length is 2');

      /*
      - we want to take the first component of the search term, and search the tree for top-level timers that match that term.
      - if we find a match,
        - we want to create a timer with the name of the second component
      - if we don't find a match,
        - we want to create a timer with that first component, and then a second timer with the first timer as a parent.
      */

      let timersTreePruned = timersTree.filter((timer) => {
        if (timer.name.toUpperCase() === searchTerm[0].toUpperCase()) {
          return timer;
        }
      });

      //console.log('appendCreateItem timersTreePruned', timersTreePruned);

      if (timersTreePruned.length > 0) {
        parentName = timersTreePruned[0].name;
        parentId = timersTreePruned[0].id;
      } else {
        parentName = searchTerm[0];
      }

      name = searchTerm[1];

    }
    
    else if (searchTerm.length === 3) {
      console.log('appendCreateItem searchTerm length is 3');

      name = searchTerm[2];

      /*
      - we want to take the first component of the search term, and search the tree for top-level timers that match that term.
      - if we find a match
        - we want to take the child timers, and search those to see if there is a match for the second component.
        - if we find a match for the second component
          - we want to create a timer with the name of the third component, with the second component as a parent
        - if we don't find a match for the second component
          - we want to create a timer for the second component, and then create another timer with the second component as a parent.
      - if we don't find a match
        - we want to create a timer with the first component, get the id, create a timer with the second component, get that id, create a timer with the third component.
      */

      let timersTreePruned = timersTree.filter((timer) => {
        if (timer.name.toUpperCase() === searchTerm[0].toUpperCase()) {
          return timer;
        }
      });

      //console.log('appendCreateItem timersTreePruned', timersTreePruned);

      if (timersTreePruned.length > 0) {
        timersTreePruned.forEach((grandParent) => {
          console.log('grandParent', grandParent);
          if (grandParent.children.length > 0) {
            grandParent.children.forEach((child) => {
              console.log('grandParent child', child);
              if (child.name.toUpperCase() == searchTerm[1].toUpperCase()) {
                console.log('WE HAVE A MATCH ON SECOND TERM', child.name);

                // we're allocating the grandparent names here because we want to make sure we're
                // referring to the right grandparent

                grandParentName = grandParent.name;
                grandParentId = grandParent.id;
                hadParentMatch = true;
                parentName = child.name;
                parentId = child.id;
              } else {
                console.log('NO MATCH');
                if (!hadParentMatch) {
                  grandParentName = grandParent.name;
                  grandParentId = grandParent.id;
                  parentName = searchTerm[1];
                }
              }
            });
          }
        });        

      } else {

        grandParentName = searchTerm[0]
        parentName = searchTerm[1];

      }

      name = searchTerm[2];

    }

    let createTimerObject = { isSearchObject: true,
                              grandParentName: grandParentName,
                              parentName: parentName,
                              name: name,
                              grandParentId: grandParentId,
                              parentId: parentId
                            };

    //console.log('createTimerObject', createTimerObject);

    
    //if (timersList.length > 0) {

      if (hasExactMatch || searchTerm.length == 0 || name.trim() == "" || name == undefined) {
        console.log('no createTimerListItem', hasExactMatch, searchTerm.length, name);
        this.createTimerListItem = null;
        return timersList;
      } else {
        console.log('createTimerListItem 1', hasExactMatch, searchTerm.length, name);
        timersList.unshift(createTimerObject);
        this.createTimerListItem = createTimerObject;
        return timersList;
      }

    /*} else {
      console.log('createTimerListItem 2', hasExactMatch, searchTerm.length, name);
      this.createTimerListItem = createTimerObject;
      return [createTimerObject];
    }*/
  }

  handleClickViewReports = () => {
    //console.log('handleClickViewReports');
    IPCCentre.showReports();
  }

  handleClickViewSettings = () => {
    //console.log('handleClickViewSettings');
    IPCCentre.showSettings();
  }

  /* #region STATS OVERLAY */
  /* 
    A stats overlay to help with Hud testing 
  */
  statsFragment = () => {

    if(Config.getShowTestOverlayFlag()){
      let runningTimerIndexString = "null"
      let runningTimerIdString = "no timer running"
      let runningTimerNameString = "no timer running"
      if(this.runningTimerIndex){
  
        //get index details
        runningTimerIndexString = this.state.runningTimerIndexLabel
  
        //get timer id and name details
        if(this.state.timersFlatSearched[this.runningTimerIndex]){
          runningTimerIdString = this.state.timersFlatSearched[this.runningTimerIndex].id
          runningTimerNameString = this.state.timersFlatSearched[this.runningTimerIndex].name
        }
      }
  
      let selectedTimerIndexString = "null"
      let selectedTimerIdString = "nothing selected"
      let selectedTimerNameString = "nothing selected"
  
      if(this.selectedTimerIndex >= 0){
  
        //get index details
        selectedTimerIndexString = this.state.selectedTimerIndexLabel
  
        //get timer details
        if(this.state.timersFlatSearched[this.selectedTimerIndex]){
          selectedTimerIdString = this.state.timersFlatSearched[this.selectedTimerIndex].id
          selectedTimerNameString = this.state.timersFlatSearched[this.selectedTimerIndex].name
        }
      }
  
      let testStats = (
        <React.Fragment>
          <div className={"lr-c-test__stats"}>
            <div>You can toggle this overlay on/off via the config file (see "showTestOverlay" setting in config)</div>
            <div>Mouse (X, Y): {this.state.mouseX}, {this.state.mouseY}</div>
            <div>Selected timer index: {selectedTimerIndexString}</div>
            <div>Selected timer id + name: [{selectedTimerIdString} -> {selectedTimerNameString}]</div>
            <div>Running timer index: {runningTimerIndexString}</div>
            <div>Running timer id + name: [{runningTimerIdString} -> {runningTimerNameString}]</div>
          </div>
          
        </React.Fragment>
      )
      return testStats
    } else {
      return (<React.Fragment></React.Fragment>)
    }
  }

  setTestStates = (mousex, mousey) => {

    if(Config.getShowTestOverlayFlag()){

      let selected = this.selectedTimerIndex
      let running = this.runningTimerIndex
      if(mousex && mousey){
        this.setState({ 
          mouseX: mousex, 
          mouseY: mousey,
          selectedTimerIndexLabel: JSON.stringify(selected),
          runningTimerIndexLabel: JSON.stringify(running)
        });
      } else {
        this.setState({ 
          mouseX: 0, 
          mouseY: 0,
          selectedTimerIndexLabel: JSON.stringify(selected),
          runningTimerIndexLabel: JSON.stringify(running)
        });
      }
    }
  }

  /* #endregion */

  onDone = () => {
    this.hideEditTimers();
  }

  onUpdateTimersTree = (treeData) => {
    this.setState({
      treeData: treeData
    })
  }

  /* ---
    Render!
  */ 
  render = () => {

    

    //console.log('hud render timersFlatSearched', this.state.timersFlatSearched);
    //console.log('hud render navMode', this.state.hudNavMode);
    //console.log('hud render mapGetTimersData', mapGetTimersData(this.props.viewer.timers));
    //console.log('hud render getFlatTimersWithParentPaths', getFlatTimersWithParentPaths(this.props.viewer.timers, false))

    if (this.state.refreshedTimers){
      IPCCentre.sendRequestToTheAdminWindowToUpdateDataFromTheRelayStore();
      const runningTimerInfo = getRunningTimerInfo(this.state.timersFlat);

      //console.log('runningTimerInfo 810', runningTimerInfo);
      IPCCentre.sendReadyToUpdateTimerStore(runningTimerInfo);
    }

    let hudPositionClassName = "lr-c-hud__position";
    let hudClassName = "lr-c-hud";
    let hudScaleStyle = { transform: 'translate(-50%, -50%) scale(1)' };

    if (this.isOnboarding()) {
      hudPositionClassName = "lr-c-hud__position lr-c-hud__position--onboarding lr-c-hud__position--hidden";
      if (this.state.onboardingStep === 7 ||
        this.state.onboardingStep === 10 ||
        this.state.onboardingStep === 11 ||
        this.state.onboardingStep === 14 ||
        this.state.onboardingStep === 15 ||
        this.state.onboardingStep === 18 ||
        this.state.onboardingStep === 19 ||
        this.state.onboardingStep === 20 ||
        this.state.onboardingStep === 22 ||
        this.state.onboardingStep === 23 ||
        this.state.onboardingStep === 24) {
        hudPositionClassName = "lr-c-hud__position lr-c-hud__position--onboarding";
      }
    } else if (!this.state.hudVisible) {
      hudPositionClassName = "lr-c-hud__position lr-c-hud__position--hidden";
    }

    let hudDetailTimerViewManageComponent = null;
    let buttonFinishEditHudClassName = "lr-c-button__finish-edit-hud";

    if (this.state.editMode) {
      hudPositionClassName = "lr-c-hud__position lr-c-hud__position--editmode"
      hudClassName = "lr-c-hud lr-c-hud--editmode";
      buttonFinishEditHudClassName = "lr-c-button__finish-edit-hud lr-c-button__finish-edit-hud--editmode";
      hudDetailTimerViewManageComponent =
      <HUDDetailViewTimerManage
        key={ 1 }
        editMode={ this.state.editMode }
        showEditTimers={ this.showEditTimers }
        hideEditTimers= {this.hideEditTimers }
        timers={ this.props.viewer.timers } 
        timerQueryArgs={ getHudTimersQueryArguments() }
        searchedTimersFullPathIds={ this.state.searchedTimersFullPathIds }
        refetch={ this.refetch }
        timersTree={ this.state.timersTree }
        onUpdateTimersTree={ this.onUpdateTimersTree }
        createChild={ this.createChild }
      />
    } else if (this.state.timerDetailOpen) {
      hudClassName = "lr-c-hud lr-c-hud--timer-detail-open";
    }

    if (this.state.editMode && !this.state.hudVisible) {
      hudPositionClassName = "lr-c-hud__position lr-c-hud__position--editmode lr-c-hud__position--hidden";
    }

    if (this.state.windowHeight < 640) {
      let hudScaleFactor = this.state.windowHeight / 640 - 0.05;
      hudScaleStyle = { transform: `translate(-50%, -50%) scale(${hudScaleFactor})` };
    }

    
    let testStats = this.statsFragment();

    let hudEmpty = null;

    if (this.state.timersFlatSearched === undefined || this.state.timersFlatSearched.length == 0) {
      hudEmpty =
      <div className="lr-c-hud__error__wrapper">
        <div className="lr-c-hud__error__container">
          <div className="lr-c-hud__empty__image"></div>
          <h1 className="lr-c-hud__error__title">No timers</h1>
          <div className="lr-c-hud__error__message">Get started by typing to add a timer, or hit <span className="lr-c-span__edit">edit</span></div>
        </div>
      </div>
    }


    let runningTimerId = null;
    //console.log("hud render this.runningTimerIndex", this.runningTimerIndex);
    if (this.runningTimerIndex !== undefined && this.runningTimerIndex !== null) runningTimerId = this.state.timersFlat[this.runningTimerIndex].id


    let hudHtml = (
      <React.Fragment>
        <div
          className={ hudPositionClassName }
          onMouseMove={
            (e) => {
              if (this.touchIndicatorCodeRef.current.childNodes.length > 0) {
                this.touchIndicatorCodeRef.current.removeChild(this.touchIndicatorCodeRef.current.childNodes[0]);
              }
              this.setTestStates(e.screenX, e.screenY)
            }
          }
          onMouseDown={
            (e) => {
              if (this.touchIndicatorCodeRef.current.childNodes.length > 0) {
                this.touchIndicatorCodeRef.current.removeChild(this.touchIndicatorCodeRef.current.childNodes[0]);
              }
              this.setTestStates(e.screenX, e.screenY)
            }
          }
          onMouseLeave={
            (e) => {
              this.handleRelease();
              this.setTestStates(e.screenX, e.screenY)
            }
            
          }>
          <div
            className={ buttonFinishEditHudClassName }
            onClick={ this.onDone }
          >
            Done
          </div>
          <div className="lr-c-hud__scale"
            style= { hudScaleStyle } >
            {testStats}
            <HudErrorStatus errorMessage={this.state.errorStatusMessage} />
            <div
              ref={ el => this.hudRef = el }
              className={ hudClassName }>

              <TillerReachability />
              
              <NetworkReachability />
              {/*<div className="lr-c-button__edit-hud"
                onClick={ this.handleClickEditTimers }></div>*/}
              <ReactCSSTransitionGroup
                transitionName="lr-u-edit-transition"
                transitionEnterTimeout={ 660 }
                transitionLeaveTimeout={ 660 }>
                { hudDetailTimerViewManageComponent }
              </ReactCSSTransitionGroup>
              <HUDNav
                searchInputInFocus={ this.state.searchInputInFocus }
                handleClickEditTimers={ this.handleClickEditTimers }
                handleClickViewReports={ this.handleClickViewReports }
                handleClickViewSettings={ this.handleClickViewSettings }
                searchTerm={ this.state.searchTerm }
                handleSearchInputChange={ this.handleSearchInputChange }
                onBlurTextInput={ this.onBlurTextInput }
                onFocusTextInput= { this.onFocusTextInput }
                focusTextInput={ this.focusTextInput }
                hudNavRef={ this.hudNavRef }
                searchInputRef={ this.searchInputRef }
                //navEditRef = { this.navEditRef }
                //navReportsRef = { this.navReportsRef }
                //navSettingsRef = { this.navSettingsRef }
                createTimerListItem = { this.createTimerListItem }
                editMode={ this.state.editMode }
              />

              <div className="lr-c-hud__contents">
                <HUDForegroundTimersList
                  touchIndicatorRef={ this.touchIndicatorRef }
                  touchIndicatorCodeRef={ this.touchIndicatorCodeRef }
                  isOnboarding={ this.isOnboarding() }
                  collapse={ this.collapse }
                  handleMouseTimerClick={ this.handleMouseTimerClick }
                  foregroundTimersRef={ el => this.foregroundTimersRef = el }
                  foregroundTimersListRef={ el => this.foregroundTimersListRef = el }
                  timersFlatSearched={ this.state.timersFlatSearched }
                  selectedTimerIndex={ this.selectedTimerIndex }
                  timerDetailOpen={ this.state.timerDetailOpen }
                  viewer={ this.props.viewer }
                  onRefresh={ this.refetch }
                  timerQueryArgs={ getHudTimersQueryArguments() }
                  timerIdPending={this.state.timerIdPending}
                  startTimeStringPending={this.state.startTimeStringPending}
                  endTimeStringPending={this.state.endTimeStringPending}
                  searchTerm={ this.state.searchTerm }
                  setRunningTimerIndex={this.setRunningTimerIndex}
                  allFlatTimers={ this.state.timersFlat }
                  runningTimerId={ runningTimerId }
                />
                <HUDBackgroundTimersList
                  handleMouseTimerClick={ this.handleMouseTimerClick }
                  backgroundTimersListRef={ el => this.backgroundTimersListRef = el }
                  timersFlatSearched={ this.state.timersFlatSearched }
                  selectedTimerIndex={ this.selectedTimerIndex }
                  timerDetailOpen={ this.state.timerDetailOpen }
                  timerIdPending={this.state.timerIdPending}
                  startTimeStringPending={this.state.startTimeStringPending}
                  endTimeStringPending={this.state.endTimeStringPending}
                  searchTerm={ this.state.searchTerm }
                />
                { hudEmpty }
              </div>
            </div>
          </div>
        </div>
        <div
          className="lr-c-hud__capture-blur"
          onClick={ () => {
            this.takeBlurRequest();
          }}
          ></div>
      </React.Fragment>
    );

    if (this.isOnboarding()) {
      return (
        <React.Fragment>
          <div className="lr-c-hud__scale-onboarding"
            style= { hudScaleStyle } >
            <Onboarding
              ref={instance => { this.onboardingRef = instance }}
              collapse={ this.collapse }
              isOnboarding={ this.isOnboarding() }
              setOnboardingStep={ this.setOnboardingStep }
              onboardingStep={ this.state.onboardingStep }
              setOnboardingFinished={ this.setOnboardingFinished }/>
          </div>
          { hudHtml }
          <style>
            {this.inlineStyles}
          </style>
        </React.Fragment>
      );

    } else {
      return (
        <React.Fragment >
          <style>
            {this.inlineStyles}
          </style>
          { hudHtml }
        </React.Fragment>
      );
    }
  }
}
HUD.propTypes = propTypes;

export default withRouter(createRefetchContainer(
  HUD, 
  graphql`
    fragment hud_viewer on User {
      timers(start: $start, end: $end, isArchived: $isArchived) {
        id,
        parentTimerId,
        name,
        isVisibleInHud,
        isArchived,
        isBillable,
        isTrackable,
        timeBudgetTotal,
        sortIndex,
        colour,
        providerId, 
        providerUserId,
        providerEntityId,
        providerEntityType,
        providerLogoUrl,
        timeslots {
          id,
          timerId,
          start,
          end,
          comment,
          providerId, 
          providerUserId,
          providerEntityId
        }
      }
    }
  `,
  graphql`
    query hud_Timers_Refetch_Query($start: String, $end: String, $isArchived: Boolean) {
      viewer {
        id
        ...hud_viewer
      }
    }
`));
