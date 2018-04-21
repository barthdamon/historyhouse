import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player'

/*
  NOTES:
  - Only supports options for two next choices
  - Preloads next choices, then hides/shows selected choice before preloading that branches next choices
  - Potential: Try to only load to a certain point the preloads then stop?

  Potential problems:
  - Going to have fullscreen issues
  - Loading videos in background make primary video too slow to stream...
*/

class RMHPlayer extends Component {

  static propTypes = {
    currentBranch: PropTypes.object.isRequired,
    nextPotentialBranches: PropTypes.array
  };

  constructor(props) {
    super(props);
    //this.handlers = createHandlers(this.props.dispatch);
  }

  render() {
    console.log("Rendering: " + this.props.currentBranch.branch_identifier);
    return (
      <div className='player-wrapper'>
        <ReactPlayer
          className='react-player'
          url={this.props.currentBranch.video_url}
          width='100%'
          height='100%'
        />
      </div>
    )
  }

}

export default connect()(RMHPlayer)