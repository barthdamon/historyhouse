import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player';
import PlayerWindow from './PlayerWindow';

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
    this.handleNewPlayer = this.handleNewPlayer.bind(this);
  }

  handleNewPlayer(inPlayer)
  {
    if (inPlayer)
    {
      inPlayer.playing = true;  
    }
  }

  render() {
    console.log("Rendering: " + this.props.currentBranch.branch_identifier);
    return (
      <div>
        <PlayerWindow src={this.props.currentBranch.video_url} loop={false} playerDelegate={this}/>
      </div>
      // return <iframe ref={(videoembed) => { 
      //   this.videoembed = videoembed;
      //   this.listenForFrameLoad();
      // }} title="History Experience" width="420" height="315" src={this.props.src}/>;
    )
  }

}

        // <ReactPlayer 
        //   ref = {player => {
        //     if (player)
        //     {
        //       console.log("New ref for player: " + player);
        //       this.primaryPlayer = player;
        //       player.playing = true;
        //       this.handleNewPlayer(player);
        //     }
        //   }}
        //   className='react-player'
        //   url={this.props.currentBranch.video_url}
        //   width='100%'
        //   height='100%'
        //   playing=true
        // />

export default connect()(RMHPlayer)