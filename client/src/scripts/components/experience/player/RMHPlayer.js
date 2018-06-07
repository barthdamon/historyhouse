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

const defaultBranchData = {
  "branch_identifier" : "placeholder_branch",
  "video_url" : "https://vimeo.com/87110435"
};

class RMHPlayer extends Component {

  static propTypes = {
    currentBranch: PropTypes.object.isRequired,
    onUpdate: PropTypes.func.isRequired,
    onDuration: PropTypes.func.isRequired,
    onFinished: PropTypes.func.isRequired,
    nextPotentialBranches: PropTypes.array,

    playerHeight: PropTypes.number.isRequired,
    playerWidth: PropTypes.number.isRequired,
    bIsExperiencePaused: PropTypes.bool.isRequired,
    bIsRootBranch: PropTypes.bool.isRequired,

    // Media Options:
    currentMediaOptions: PropTypes.array,
    selectedMediaOption: PropTypes.object
  };

  constructor(props) {
    super(props);
    this.players = [{}, {}, {}];
    this.getBranchesForEachWindow = this.getBranchesForEachWindow.bind(this);
    this.getBackgroundPlayerSource = this.getBackgroundPlayerSource.bind(this);

    // this.state = {
    //   "playingLoadedBranch": false
    // }
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {


    // this.setState({"playingLoadedBranch": playingLoadedBranch});
  }

  getPlayerWindow(inPlayerIndex, inWindowBranches)
  {
    var branch = inWindowBranches[inPlayerIndex];
    if (inWindowBranches[inPlayerIndex] === void 0)
    {
      branch = defaultBranchData;
    }

    const isPrimaryPlayer = branch.branch_identifier == this.props.currentBranch.branch_identifier;
    // if (isPrimaryPlayer)
    // {
    //   console.log("Player "+ inPlayerIndex + "is primary!");
    //   console.log("New primary player for: " + branch.branch_identifier);
    // }
    //console.log("Making player window for: " + branch.branch_identifier);
    return (
      <PlayerWindow
        key = {inPlayerIndex}
        ref = {player => {
          if (player)
          {
            console.log("Storing ref in player " + inPlayerIndex + " for " + branch.branch_identifier);
            this.players[inPlayerIndex] = player;
          }
        }}
        playerHeight={this.props.playerHeight}
        playerWidth={this.props.playerWidth}
        branchIdentifier={branch.branch_identifier}
        src={branch.video_url} 
        loop={false} 
        playerDelegate={this}
        onPrimaryProgress={this.props.onUpdate.bind(this)}
        onPrimaryDuration={this.props.onDuration.bind(this)}
        onPrimaryFinished={this.props.onFinished.bind(this)}
        bBackgroundPlayerActive={this.props.selectedMediaOption != null}
        bIsExperiencePaused={this.props.bIsExperiencePaused}
        bIsPrimaryPlayer={isPrimaryPlayer}
      />
    )
  }

  render() {
    let windowBranches = this.getBranchesForEachWindow();
    //let mapper = [0,1,2];
    // let playerWindows = mapper.map(index => {
    //   return this.getPlayerWindow(index, windowBranches);
    // })

    // When selected media object still want to have all the players rendered. 
    // Just want them paused and then to have the background window playing....
    var containerStyle = {
      position: 'relative',
      margin: '0 auto'
    }

    return (
      <div>
        <div id="container" style={containerStyle}>
          {this.getPlayerWindow(0, windowBranches)}
          {this.getPlayerWindow(1, windowBranches)}
          {this.getPlayerWindow(2, windowBranches)}
        </div>
        <div>
          <BackgroundPlayer
            ref = {player => {
              if (player)
              {
                this.backgroundPlayer = player;
                //console.log("New background player: " + player);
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

    var playerReferences = this.players;
    // for (const [index, player] of playerReferences.entries()) {
    //   if (player.props)
    //   {
    //     console.log("Have player reference: " + player.props.branchIdentifier);
    //   }
    // }


    var windowBranches = [defaultBranchData,defaultBranchData,defaultBranchData];


    // index is the # of the window out of the three... Assumes their index in player references will stay the same...
    if (!this.players[0].props)
    {
      // no players spawned yet, set to whatever we want them to be...
      var defaultBranches = [this.props.currentBranch];
      Array.prototype.push.apply(defaultBranches, this.props.nextPotentialBranches);
      // defaultBranches.forEach(branch => {
      //   console.log("DEFAULT BRANCH: " + branch.branch_identifier);
      // })
      return defaultBranches;
    }

    // go through all branches and if the current branch or next branch
    var bHaveCurrentBranch = false;
    for (const [index, player] of playerReferences.entries()) {
      //console.log("Determining preloaded branch: " + player.props.branchIdentifier);
      if (player.props.branchIdentifier == this.props.currentBranch.branch_identifier)
      {
        windowBranches[index] = this.props.currentBranch;
        bHaveCurrentBranch = true;
        //console.log("Using preloaded: " + this.props.currentBranch.branch_identifier);
        break;
      }
    }

    if (!bHaveCurrentBranch)
    {
      //console.log("Doesn't have current branch, setting window branch: " + this.props.currentBranch);
      var restartBranches = windowBranches;
      restartBranches[0] = this.props.currentBranch;
      var playerIndex = 1;
      this.props.nextPotentialBranches.forEach(branch=> {
        restartBranches[playerIndex] = branch;
        ++playerIndex;
      });
      return restartBranches;
    }

    var takenPlayerIndexes = [];
    this.props.nextPotentialBranches.forEach(branch => {
      // Assumes there will be enough empty players for the additional branches (only ever two)
      for (const [index, player] of playerReferences.entries()) {
        if (player.props.branchIdentifier != this.props.currentBranch.branch_identifier && !takenPlayerIndexes.includes(index))
        {
          takenPlayerIndexes.push(index);
          //console.log("Setting other branch: " + branch.branch_identifier + " on index: " + index);
          windowBranches[index] = branch;
          break;
        }
      }
    });

    return windowBranches;
  }

}

export default connect()(RMHPlayer)