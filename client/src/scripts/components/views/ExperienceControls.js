import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import { Grid, Label, Button, Icon, Transition } from 'semantic-ui-react';
import { Slider } from 'react-semantic-ui-range'
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';

class ExperienceControls extends Component {

  static propTypes = {
   controlsVisible: PropTypes.bool.isRequired
  };

	constructor(props) {
		super(props);
		this.formatSecondsString = this.formatSecondsString.bind(this);
		this.togglePaused = this.togglePaused.bind(this);
		this.toggleFullscreen = this.toggleFullscreen.bind(this);
		this.showDecisionTree = this.showDecisionTree.bind(this);
	}

	togglePaused()
	{
		console.log("Toggling experience paused");
		this.props.toggleExperiencePaused(!this.props.bIsExperiencePaused);
	}

	toggleFullscreen()
	{
		this.props.onFullScreenChange(!this.props.bIsExperienceFullscreen);
	}

	showDecisionTree()
	{
		this.props.showDecisiontree();
	}


	formatSecondsString(inSeconds)
	{
		let roundedSeconds = Math.round( inSeconds );
	  	let minutes = Math.floor(roundedSeconds / 60);
	  	let seconds = roundedSeconds - minutes * 60;
	  	let secondsString = seconds >= 10 ? seconds : '0' + seconds;
	  	let minutesString = minutes >= 10 ? minutes : '0' + minutes;
	  	return minutesString + ':' + secondsString;
	}

  render() {
  	var progress = this.props.primaryVideoProgressPercentage * 100;
  	let elapsed = this.props.primaryVideoElapsed;
  	let displayTime = this.formatSecondsString(elapsed);

  	let playIconName = this.props.bIsExperiencePaused ? 'play' : 'pause';
  	let fullscreenIconName = this.props.bIsExperienceFullscreen ? 'compress' : 'expand';


// Don't give option to go back. Whole point is you are making history on the fly. Pausing is fine.
// Options are big pause button in the middle, volume, fullscreen, and closed captions on the right.
// WHERE IS THE TREE OPTION??? BENEATH PLAY? - NO. no need. Upper right on pause? - that seems right.
// 
// controls animate up when your mouse moves. Go away after the mouse stops moving after a few seconds.
// on the top there is a back button when the video is paused that has "Cuban Missile Crises" and a back button

	return (
		<Transition.Group 
			animation={'slide up'} 
			duration={3}>
         {
         	this.props.controlsVisible &&
		      <Grid celled style={{height:this.props.windowDimensions.playerHeight * .2, margin: '0px'}}>
			   	<Grid.Row  style={{zIndex: 1000}}>
						<Grid.Column width={2} style={{paddingRight: '0px'}}>
							<Link to={`/`}>
								Remake History
							</Link>
						</Grid.Column>	
						<Grid.Column width={2} style={{paddingRight: '0px'}}>
				    		<Button 
				    			onClick={this.showDecisionTree} 
				    			// style={{marginLeft: '0px'}} 
				    			icon={'sitemap'}
				    		/>
						</Grid.Column>			   	
				      <Grid.Column width={3}>
						</Grid.Column>
						<Grid.Column width={2} size={'large'} style={{textAlign: 'center'}}>
				    		<Button
				    			circular
				    			primary
				    			onClick={this.togglePaused} 
				    			// style={{marginLeft: '0px'}} 
				    			icon={playIconName}
				    		/>
						</Grid.Column>
				      <Grid.Column width={5}>
						</Grid.Column>
						<Grid.Column width={2} style={{paddingLeft: '0px'}}>
				    		<Button 
				    			onClick={this.toggleFullscreen} 
				    			// style={{marginLeft: '0px'}} 
				    			icon={fullscreenIconName}
				    		/>
						</Grid.Column>
					</Grid.Row>
				</Grid>
			}
      </Transition.Group>
	);
  }
}

function mapStateToProps(state) {
   return { 
   	windowDimensions: state.reducer.windowDimensions,
     	primaryVideoProgressPercentage: state.reducer.primaryVideoProgressPercentage,
     	primaryVideoElapsed: state.reducer.primaryVideoElapsed,
     	currentBranch: state.reducer.currentBranch,
     	currentMediaOptions: state.reducer.currentMediaOptions,
     	currentChoices: state.reducer.currentChoices,
     	bIsExperiencePaused: state.reducer.bIsExperiencePaused,
     	bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen
   };
}

function mapDispatchToProps(dispatch) {
	return {
		toggleExperiencePaused: (inPaused) => {dispatch(actions.toggleExperiencePaused(inPaused))},
		onFullScreenChange: (isFull) => {dispatch(actions.toggleExperienceFullScreen(isFull))},
		showDecisiontree: () => {dispatch(actions.toggleDecisionTree(true))}
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceControls);
