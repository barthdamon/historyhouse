import React, { Component } from 'react';
import Timeline from './Timeline';
import UHIFrame from './UHIFrame';

import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../redux/actions';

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
    				<Timeline result={this.props.result} events={this.props.events}></Timeline>
    			</div>
    		);
  		}

  		return (
  			<div>
  				<h1>VIDEO:</h1>
  				<UHIFrame src="http://dev.eko.studio/?devhost=0.0.0.0%3A8000"></UHIFrame>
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
   	events: state.reducer.events
   };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators(actions, dispatch)
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceView);