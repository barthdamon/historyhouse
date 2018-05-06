import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import PropTypes from 'prop-types';
import Fullscreen from "react-full-screen";
import { Dimmer, Loader, Segment } from 'semantic-ui-react';
import { Grid } from 'semantic-ui-react';

import Timeline from '../experience/result/Timeline';
import ExperienceManager from '../experience/ExperienceManager';

import DecisionTree from '../experience/tree/DecisionTree';

class ExperienceView extends Component {

	constructor(props) {
		super(props);
		this.RenderForStage = this.RenderForStage.bind(this);
    this.getExperienceView = this.getExperienceView.bind(this);
    this.updateDimensions = this.updateDimensions.bind(this);

    this.state = {
      playerWidth: 0,
      playerHeight: 0,
      windowWidth: 0,
      windowHeight: 0
    }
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
    this.setState({
      playerWidth: playerWidth, 
      playerHeight: playerHeight, 
      windowWidth: width, 
      windowHeight: height
    });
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

  getExperienceView()
  {
    if (this.props.result)
    {
      //TODO: might want this to be it's own route to switch around with...
      // Also might want to have "you remade history" be, "you remember history" if you get it right...
      return (
        <div className="ui centered grid" style={{marginTop: '0px'}}>
          <div className={"column timelineContainer"} style={{paddingTop: '0px'}}>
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

	RenderForStage() {
    let decisionTreeVisibility = this.props.bDecisionTreeActive ? 'visible': 'hidden';

		if (this.props.experienceData) {
      return (
        <div>
          <Grid 
            celled 
            style={{
              padding: '0px',
              margin: '0px', 
              zIndex: 2000, 
              height: this.state.playerHeight, 
              position: 'absolute',
              visibility: decisionTreeVisibility
            }}>
            <Grid.Column width={16} style={{height: this.state.playerHeight, padding: '0px'}}>
              <DecisionTree height={this.state.windowHeight} width={this.state.windowWidth}/>
            </Grid.Column>
          </Grid>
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
    bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen,
    bDecisionTreeActive: state.reducer.bDecisionTreeActive
   };
}

function mapDispatchToProps(dispatch) {
  return {
    experienceSelected: (identifier) => {dispatch(actions.loadExperience(identifier))},
    onFullScreenChange: (isFull) => {dispatch(actions.loadExperience(isFull))}
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceView);


