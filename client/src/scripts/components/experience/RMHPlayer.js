import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

/*
  NOTES:
  - Only supports options for two next choices
  - Preloads next choices, then hides/shows selected choice before preloading that branches next choices
  - Potential: Try to only load to a certain point the preloads then stop?

  Potential problems:
  - Going to have fullscreen issues
  - Loading videos in background make primary video too slow to stream...
*/


let createHandlers = function(dispatch) {
  let onDecisionHistory = function(decisionHistory) {
    dispatch(actions.decisionHistoryAcquired(decisionHistory));
  };

  return {
    onDecisionHistory,
    // other handlers
  };
}

class RMHPlayer extends Component {
  static propTypes = {
    src: PropTypes.string.isRequired,
  };

  constructor(props) {
    super(props);
    this.listenForFrameLoad = this.listenForFrameLoad.bind(this);
    this.onCTXMessage = this.onCTXMessage.bind(this);
    this.handlers = createHandlers(this.props.dispatch);
  }

  listenForFrameLoad()
  {
    // if (this.videoembed)
    // {
    //   this.videoembed.addEventListener('load', this.onIFrameLoad);
    // }

    console.log("FRAME LOADED, ADDING LISTERNERS");
    window.addEventListener('message', this.onCTXMessage);
  }

  onCTXMessage(event)
  {
    if (event.data.decisionHistory)
    {
      console.log("Dispatching on Decision History Acquired");
      this.handlers.onDecisionHistory(event.data.decisionHistory);
    }
    //   console.log(event.origin);
    //   if (event.origin == "http://0.0.0.0:8000")
    //   {
    //     console.log("Proper origin");
    //   }
    //   console.log("react message received" + JSON.stringify(event.data));
    // }
  }

  render() {
    return <iframe ref={(videoembed) => { 
        this.videoembed = videoembed;
        this.listenForFrameLoad();
      }} title="History Experience" width="420" height="315" src={this.props.src}/>;
  }

}

export default connect()(RMHPlayer)