import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';

import Timeline from '../result/Timeline';
import ExperienceManager from '../experience/ExperienceManager';

class ExperienceView extends Component {

	constructor(props) {
		super(props);

		this.RenderForStage = this.RenderForStage.bind(this);
	}

	RenderForStage() {
  		const bhasResultData = this.props.bHasResultData;
  		// TODO: render loading for when video is finished...
  		if (bhasResultData) {
    		return (
    			<div>
    				<h1>TIMELINE:</h1>
    				<Timeline result={this.props.result}></Timeline>
    			</div>
    		);
  		}

  		return (
  			<div>
  				<ExperienceManager src="http://dev.eko.studio/?devhost=0.0.0.0%3A8000"></ExperienceManager>
  			</div>
  		);
	}

	render() {
		return (
			<div>
				<this.RenderForStage />
			</div>
		);
	}
}

function mapStateToProps(state) {
   return { 
   	bHasResultData: state.reducer.bHasResultData,
   	result: state.reducer.result,
    experience: state.reducer.experience
   };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators(actions, dispatch)
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceView);