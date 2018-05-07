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
	}

  componentWillMount()
  {
    const identifier = this.props.selectedExperienceIdentifier;

    // if (identifier)
    // {
    //   this.props.experienceSelected(identifier);
    // }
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
          <ExperienceManager/>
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
              height: this.props.windowDimensions.playerHeight, 
              position: 'absolute',
              visibility: decisionTreeVisibility
            }}>
            <Grid.Column width={16} style={{height: this.props.windowDimensions.playerHeight, padding: '0px'}}>
              <DecisionTree height={this.props.windowDimensions.windowHeight} width={this.props.windowDimensions.windowWidth}/>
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
    windowDimensions: state.reducer.windowDimensions,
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


