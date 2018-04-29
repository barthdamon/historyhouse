import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../../redux/actions';

import ReactPlayer from 'react-player';
import PlayerWindow from './PlayerWindow';
import BackgroundPlayer from './BackgroundPlayer';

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
    onUpdate: PropTypes.func.isRequired,
    onDuration: PropTypes.func.isRequired,
    onFinished: PropTypes.func.isRequired,
    nextPotentialBranches: PropTypes.array,

    // Media Options:
    currentMediaOptions: PropTypes.array,
    selectedMediaOption: PropTypes.object
  };

  constructor(props) {
    super(props);
    this.handleNewPlayer = this.handleNewPlayer.bind(this);
    this.getBranchesForEachWindow = this.getBranchesForEachWindow.bind(this);
    this.getBackgroundPlayerSource = this.getBackgroundPlayerSource.bind(this);
  }

  handleNewPlayer(inPlayer, inBranch)
  {
    if (inPlayer)
    {
      // this.props.playerReferences.push(inPlayer);
      if (inBranch.branch_identifier != this.props.currentBranch.branch_identifier)
      {
        //inPlayer.setInBackground();
      }
    }
  }

  render() {
    // First go through each window and find out which window is the new primary window... 
    // then set that windows properties to the current branch (even though basically leaving it alone)
    // Then take the remaining two windows and portray them for the current branches next options...
    // Window One
    // Window Two
    // Window Three


    // When selected media object still want to have all the players rendered. 
    // Just want them paused and then to have the background window playing....
    var windowBranches = this.getBranchesForEachWindow();
    var containerStyle = {
      position: 'relative'
    }

    return (
      <div>
        <div id="container" style={containerStyle}>

          <PlayerWindow
            ref = {player => {
              if (player)
              {
                this.playerOne = player;
                console.log("New ref for player: " + player);
                this.handleNewPlayer(player, windowBranches[0]);
              }
            }}
            branchIdentifier={windowBranches[0].branch_identifier}
            src={windowBranches[0].video_url} 
            loop={false} 
            playerDelegate={this}
            onPrimaryProgress={this.props.onUpdate.bind(this)}
            onPrimaryDuration={this.props.onDuration.bind(this)}
            onPrimaryFinished={this.props.onFinished.bind(this)}
            bBackgroundPlayerActive={this.props.selectedMediaOption != null}
            bIsPrimaryPlayer={windowBranches[0].branch_identifier == this.props.currentBranch.branch_identifier}
          />
          
          <PlayerWindow
            ref = {player => {
              if (player)
              {
                this.playerTwo = player;
                console.log("New ref for player: " + player);
                this.handleNewPlayer(player, windowBranches[1]);
              }
            }}
            branchIdentifier={windowBranches[1].branch_identifier}
            src={windowBranches[1].video_url} 
            loop={false} 
            playerDelegate={this}
            onPrimaryProgress={this.props.onUpdate.bind(this)}
            onPrimaryDuration={this.props.onDuration.bind(this)}
            onPrimaryFinished={this.props.onFinished.bind(this)}
            bBackgroundPlayerActive={this.props.selectedMediaOption != null}
            bIsPrimaryPlayer={windowBranches[1].branch_identifier == this.props.currentBranch.branch_identifier}
          />

          <PlayerWindow
            ref = {player => {
              if (player)
              {
                this.playerThree = player;
                console.log("New ref for player: " + player);
                this.handleNewPlayer(player, windowBranches[2]);
              }
            }}
            branchIdentifier={windowBranches[2].branch_identifier}
            src={windowBranches[2].video_url} 
            loop={false} 
            playerDelegate={this}
            onPrimaryProgress={this.props.onUpdate.bind(this)}
            onPrimaryDuration={this.props.onDuration.bind(this)}
            onPrimaryFinished={this.props.onFinished.bind(this)}
            bBackgroundPlayerActive={this.props.selectedMediaOption != null}
            bIsPrimaryPlayer={windowBranches[2].branch_identifier == this.props.currentBranch.branch_identifier}
          />
        </div>

        <div>
          <BackgroundPlayer
            ref = {player => {
              if (player)
              {
                this.backgroundPlayer = player;
                console.log("New background player: " + player);
              }
            }}
            src={this.getBackgroundPlayerSource()} 
            loop={true}
            playerDelegate={this}
            bBackgroundPlayerActive={this.props.selectedMediaOption != null}
          />
        </div>
      </div>
    )
  }

  getBackgroundPlayerSource()
  {
    if (this.props.selectedMediaOption)
    {
      return this.props.selectedMediaOption.background_url;
    }

    if (this.props.currentMediaOptions && this.props.currentMediaOptions.length > 0)
    {
      return this.props.currentMediaOptions[0].background_url;
    }

    return "";
  }

  getBranchesForEachWindow()
  {
    // index is the # of the window out of the three... Assumes their index in player references will stay the same...
    if (!this.playerOne)
    {
      // no players spawned yet, set to whatever we want them to be...
      var defaultBranches = [this.props.currentBranch];
      Array.prototype.push.apply(defaultBranches, this.props.nextPotentialBranches);
      return defaultBranches;
    }

    var playerReferences = [this.playerOne, this.playerTwo, this.playerThree];
    let defaultBranchData = {
      "branch_identifier" : "placeholder_branch",
      "video_url" : "https://vimeo.com/87110435"
    };
    var windowBranches = [defaultBranchData,defaultBranchData,defaultBranchData];
    for (const [index, player] of playerReferences.entries()) {
      if (player.props.branchIdentifier == this.props.currentBranch.branch_identifier)
      {
        windowBranches[index] = this.props.currentBranch;
        break;
      }
    }

    // now we need a branch for the other window slots
    this.props.nextPotentialBranches.forEach(branch => {
      // Assumes there will be enough empty players for the additional branches (only ever two)
      for (const [index, player] of playerReferences.entries()) {
        if (player.props.branchIdentifier != this.props.currentBranch.branch_identifier)
        {
          windowBranches[index] = branch;
          break;
        }
      }
    });

    return windowBranches;
  }

}

export default connect()(RMHPlayer)