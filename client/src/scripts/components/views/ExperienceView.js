import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import PropTypes from 'prop-types';

import Timeline from '../result/Timeline';
import ExperienceManager from '../experience/ExperienceManager';

class ExperienceView extends Component {

  static propTypes = {
    selectedExperienceIdentifier: PropTypes.string,
    selectedExperience: PropTypes.object,
    experienceData: PropTypes.object,
    result: PropTypes.object
  };

	constructor(props) {
		super(props);
		this.RenderForStage = this.RenderForStage.bind(this);
	}

  componentDidMount() {
    const identifier = this.props.selectedExperienceIdentifier;
    if (identifier)
    {
      this.props.experienceSelected(identifier);
    }
  }

	RenderForStage() {
    if (this.props.result)
    {
      //TODO: might want this to be it's own route to switch around with...
      return (
        <div>
          <h1>TIMELINE:</h1>
          <Timeline result={this.props.result}></Timeline>
        </div>
      );
    }
		else if (this.props.experienceData) {
      return (
        <div>
          <ExperienceManager></ExperienceManager>
        </div>
      );
		}
    else
    {
      return (
        <div>
          Loading Experience...
        </div>
      );
    }
	}

	render() {
		return (
			<div>
				<this.RenderForStage />
			</div>
		);
	}
}

let createHandlers = function(dispatch) {
  let experienceSelected = function(identifier) {
    
  };

  return {
    experienceSelected
  };
}

function mapStateToProps(state) {
   return { 
    selectedExperienceIdentifier: state.reducer.selectedExperienceIdentifier,
    selectedExperience: state.reducer.selectedExperience,
    experienceData: state.reducer.selectedExperienceData,
    result: state.reducer.result
   };
}

function mapDispatchToProps(dispatch) {
  return {
    experienceSelected: (identifier) => {dispatch(actions.loadExperience(identifier))}
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceView);