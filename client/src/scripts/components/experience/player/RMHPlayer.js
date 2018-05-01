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
    this.players = [{}, {}, {}];
    this.getBranchesForEachWindow = this.getBranchesForEachWindow.bind(this);
    this.getBackgroundPlayerSource = this.getBackgroundPlayerSource.bind(this);
  }

  getPlayerWindow(inPlayerIndex, inWindowBranches)
  {
    return (
      <PlayerWindow
        key = {inPlayerIndex}
        ref = {player => {
          if (player)
          {
            this.players[inPlayerIndex] = player;
          }
        }}
        branchIdentifier={inWindowBranches[inPlayerIndex].branch_identifier}
        src={inWindowBranches[inPlayerIndex].video_url} 
        loop={false} 
        playerDelegate={this}
        onPrimaryProgress={this.props.onUpdate.bind(this)}
        onPrimaryDuration={this.props.onDuration.bind(this)}
        onPrimaryFinished={this.props.onFinished.bind(this)}
        bBackgroundPlayerActive={this.props.selectedMediaOption != null}
        bIsPrimaryPlayer={inWindowBranches[inPlayerIndex].branch_identifier == this.props.currentBranch.branch_identifier}
      />
    )
  }

  render() {
    let windowBranches = this.getBranchesForEachWindow();
    let mapper = [0,1,2];
    let playerWindows = mapper.map(index => {
      return this.getPlayerWindow(index, windowBranches);
    })

    // When selected media object still want to have all the players rendered. 
    // Just want them paused and then to have the background window playing....

    var containerStyle = {
      position: 'relative'
    }

    return (
      <div>
        <div id="container" style={containerStyle}>
          {playerWindows}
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
    if (!this.players[0].props)
    {
      // no players spawned yet, set to whatever we want them to be...
      var defaultBranches = [this.props.currentBranch];
      Array.prototype.push.apply(defaultBranches, this.props.nextPotentialBranches);
      return defaultBranches;
    }

    var playerReferences = this.players;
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








/*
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
        </div>*/