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
    nextPotentialBranches: PropTypes.array,
    playerReferences: PropTypes.array
  };

  constructor(props) {
    super(props);
    this.handleNewPlayer = this.handleNewPlayer.bind(this);
    this.getPlayerWindows = this.getPlayerWindows.bind(this);
  }

  handleNewPlayer(inPlayer, inBranch)
  {
    if (inPlayer)
    {
      // let newReference = {
      //   player: inPlayer,
      //   branch: inBranch
      // };
      this.props.playerReferences.push(inPlayer);
      if (inBranch.branch_identifier != this.props.currentBranch.branch_identifier)
      {
        inPlayer.setInBackground();
      }
    }
  }

  getPlayerWindows()
  {
    var branches = this.props.nextPotentialBranchs ? this.props.nextPotentialBranches : [];
    branches.push(this.props.currentBranch);
    if (this.props.playerReferences.length == 0)
    {
      var playerWindows = branches.map((branch) => {
        let branchUrl = branch.video_url;
        return (
          <PlayerWindow
          ref = {player => {
          if (player)
          {
            console.log("New ref for player: " + player);
            this.primaryPlayer = player;
            player.playing = true;
            this.handleNewPlayer(player, branch);
          }
          }}
          src={branchUrl} 
          loop={false} 
          playerDelegate={this}/>
        )
      });
      return playerWindows;
    }
    else
    {
      var playerReferenceHTML = this.playerReferences.map(player => {
        return (
          player
        );
      });
      return playerReferenceHTML;
    }
  }

  render() {
    console.log("Rendering: " + this.props.currentBranch.branch_identifier);
    // If we already have the player ref's then just reuse them and change the props, 
    // otherwise create all new ones.


    var playerWindows = this.getPlayerWindows();

    return (
      <div>
        {playerWindows}
      </div>
    )
  }

}

export default connect()(RMHPlayer)