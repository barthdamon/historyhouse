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
    this.playerReferences = [];
  }

  handleNewPlayer(inPlayer, inBranch)
  {
    if (inPlayer)
    {
      let newReference = {
        player: inPlayer,
        branch: inBranch
      };

      this.playerReferences.push(newReference);
      if (inBranch.branch_identifier != this.props.currentBranch.branch_identifier)
      {
        inPlayer.setInBackground();
      }
    }
  }

  render() {
    console.log("Rendering: " + this.props.currentBranch.branch_identifier);
    // If we already have the player ref's then just reuse them and change the props, 
    // otherwise create all new ones.
    return (
      <div>
        <PlayerWindow
          ref = {player => {
            if (player)
            {
              console.log("New ref for player: " + player);
              this.primaryPlayer = player;
              player.playing = true;
              this.handleNewPlayer(player);
            }
          }}
         src={this.props.currentBranch.video_url} 
         loop={false} 
         playerDelegate={this}/>
      </div>
    )
  }

}

        // <ReactPlayer 

        //   className='react-player'
        //   url={this.props.currentBranch.video_url}
        //   width='100%'
        //   height='100%'
        //   playing=true
        // />

export default connect()(RMHPlayer)