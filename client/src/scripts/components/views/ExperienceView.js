import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import PropTypes from 'prop-types';
import Fullscreen from "react-full-screen";
import { Dimmer, Loader, Segment } from 'semantic-ui-react'

import Timeline from '../experience/result/Timeline';
import ExperienceManager from '../experience/ExperienceManager';

import DecisionTree from '../experience/tree/DecisionTree';

class ExperienceView extends Component {

	constructor(props) {
		super(props);
		this.RenderForStage = this.RenderForStage.bind(this);
    this.getDecisionTree = this.getDecisionTree.bind(this);
    this.getExperienceView = this.getExperienceView.bind(this);
    this.updateDimensions = this.updateDimensions.bind(this);
	}


  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (prevProps.bIsExperienceFullscreen && !this.props.bIsExperienceFullscreen)
    {
      this.updateDimensions();
    }

  }

  updateDimensions() {
    let width = window.innerWidth;
    let height = window.innerHeight;

    let widthMultiplier = this.props.bIsExperienceFullscreen ? 1 : width < 991 ? 1 : 0.872;
    let playerWidth = width * widthMultiplier;

    // maintaining 16x9 if not fullscreen
    let playerHeight = this.props.bIsExperienceFullscreen ? height : playerWidth * .5625;

    console.log("WINDOW WIDTH: " + width);
    this.setState({playerWidth: playerWidth, playerHeight: playerHeight});
  }

  componentWillMount()
  {
    const identifier = this.props.selectedExperienceIdentifier;

    // if (identifier)
    // {
    //   this.props.experienceSelected(identifier);
    // }
    this.updateDimensions();
  }

  componentDidMount() 
  {
    window.addEventListener("resize", this.updateDimensions);
  }

  componentWillUnmount()
  {
    window.removeEventListener("resize", this.updateDimensions);
  }

  getDecisionTree()
  {
    return (
      <div className= "decisionTreeContainer">
        <DecisionTree
          experienceData={this.props.experienceData} 
          rootExperienceBranch={this.props.rootExperienceBranch}
          currentBranch={this.props.currentBranch}
          userHistory={{}}
          onBranchSelected={this.props.branchSelected.bind(this)}
          onResultSelected={this.props.resultSelected.bind(this)}
        />
      </div>
    )
  }

  getExperienceView()
  {
    if (this.props.result)
    {
      //TODO: might want this to be it's own route to switch around with...
      // Also might want to have "you remade history" be, "you remember history" if you get it right...
      return (
        <div className="ui centered grid">
          <div className={"column timelineContainer"}>
            <Timeline result={this.props.result}></Timeline>
          </div>
        </div>
      );
    }
    else
    {
      return (
        <div>
          <ExperienceManager playerHeight={this.state.playerHeight} playerWidth={this.state.playerWidth}/>
        </div>
      );
    }
  }
          //{this.getDecisionTree()}
	RenderForStage() {

		if (this.props.experienceData) {
      return (
        <div>
          {this.getExperienceView()}
        </div>
      );
		}
    else
    {
      return (
        <div className="ui centered grid">
          <div className="column centered" style={{marginTop: '150px'}}>
            <Dimmer active inverted>
              <Loader
                inline={true}
              >
                Loading Experience...
              </Loader>
            </Dimmer>
          </div>
        </div>
      );
    }
	}

	render() {
		return (
      <Fullscreen
        enabled={this.props.bIsExperienceFullscreen}
        onChange={isFull => this.props.onFullScreenChange(isFull)}
      >
        <div className="full-screenable-node">
          <this.RenderForStage />
        </div>
      </Fullscreen>
		);
	}

}


function mapStateToProps(state) {
   return { 
    selectedExperienceIdentifier: state.reducer.selectedExperienceIdentifier,
    selectedExperience: state.reducer.selectedExperience,
    rootExperienceBranch: state.reducer.rootExperienceBranch,
    currentAvailableChoices: state.reducer.currentAvailableChoices,
    currentAvailableMediaOptions: state.reducer.currentAvailableMediaOptions,
    currentBranch: state.reducer.currentBranch,
    experienceData: state.reducer.selectedExperienceData,
    result: state.reducer.result,
    bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen
   };
}

function mapDispatchToProps(dispatch) {
  return {
    branchSelected: (branch) => {dispatch(actions.branchSelected(branch))},
    resultSelected: (result, branch) => {dispatch(actions.resultSelected(result, branch))},
    experienceSelected: (identifier) => {dispatch(actions.loadExperience(identifier))},
    onFullScreenChange: (isFull) => {dispatch(actions.loadExperience(isFull))}
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceView);