import React, { Component } from 'react';
import PropTypes from 'prop-types';

class UHIFrame extends Component {
  static propTypes = {
    src: PropTypes.string.isRequired,
    onLoad: PropTypes.func,
  };

  constructor(props) {
    super(props);
    this.listenForFrameLoad = this.listenForFrameLoad.bind(this);
    this.onIFrameLoad = this.onIFrameLoad.bind(this);
  }

  listenForFrameLoad()
  {
    if (this.videoembed)
    {
      this.videoembed.addEventListener('load', this.onIFrameLoad);
    }

    window.addEventListener('message', this.handleFrameTasks.bind(this))
  }

  handleFrameTasks(event)
  {
    if (event.data.decisionHistory)
    {
      console.log(event.origin);
      if (event.origin == "http://0.0.0.0:8000")
      {
        console.log("Proper origin");
      }
      console.log("react message received" + JSON.stringify(event.data));
    }
    // console.log(event.origin);
    // console.log(event.data);
  }

  onIFrameLoad()
  {
    //console.log(this.videoembed.contentWindow);
    this.props.onLoad(window);
  }

  render() {
    return <iframe ref={(videoembed) => { 
        this.videoembed = videoembed;
        this.listenForFrameLoad();
      }} title="History Experience" width="420" height="315" {...this.props}/>;
  }

}

export default UHIFrame