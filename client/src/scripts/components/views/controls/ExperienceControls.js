import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../../redux/actions';
import { Grid, Label, Button, Icon, Transition } from 'semantic-ui-react';
import { Slider } from 'react-semantic-ui-range'
import { Link } from 'react-router-dom';
import RMHScrubber from './RMHScrubber';

class ExperienceControls extends Component {

  static propTypes = {
  };

	constructor(props) {
		super(props);
		this.formatSecondsString = this.formatSecondsString.bind(this);
		this.togglePaused = this.togglePaused.bind(this);
		this.toggleFullscreen = this.toggleFullscreen.bind(this);
		this.skipToChoice = this.skipToChoice.bind(this);
		this.showDecisionTree = this.showDecisionTree.bind(this);
		this.onMouseMove = this.onMouseMove.bind(this);
		this.getSkipToChoiceButton = this.getSkipToChoiceButton.bind(this);
		this.state={
			bControlsVisible: true,
			currentCount: 0
		};
	}

	componentWillUnmount()
	{
		clearInterval(this.intervalId);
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

	skipToChoice()
	{
		this.props.skipToNextChoice();
	}

	onMouseMove(event)
	{
		//console.log("ON MOUSE MOVE!");
		if (!this.state.bControlsVisible)
		{
			this.setState({
				bControlsVisible: true
			});
		}

		clearInterval(this.intervalId);
		this.intervalId = setInterval(this.timer.bind(this), 1000);
		this.setState({
			currentCount: 0
		});
	}

	timer() {
		this.setState({
			currentCount: this.state.currentCount + 1
		});

		if (this.state.currentCount >= 2 && !this.props.bIsExperiencePaused)
		{
			clearInterval(this.intervalId);
			this.setState({
				bControlsVisible: false
			})
		}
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

	getSkipToChoiceButton()
	{
		if (this.props.currentChoices && this.props.currentChoices.length > 0)
		{
			return (
	    		<Button 
	    			onClick={this.skipToChoice} 
	    			// style={{marginLeft: '0px'}} 
	    			icon={'random'}
	    		/>
			);
		}
		else
		{
			return (<div></div>);
		}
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
	let heightMultiplier = this.props.windowDimensions.playerWidth > 700 ? .3 : .2;
	let height = this.props.windowDimensions.playerHeight * heightMultiplier;
	let width = this.props.windowDimensions.playerWidth;

	if (!this.state.bControlsVisible)
	{
		return (
			<div style={{width:width, height:height, zIndex: 1000}} onMouseMove={this.onMouseMove} onClick={this.onMouseMove}>
				<Grid celled style={{width: width, height: height, margin: '0px', zIndex: 1000}}>
					<Grid.Column width={16} style={{height: height, zIndex: 1000}}>
					</Grid.Column>
				</Grid>
			</div>
		);
	}

	return (
		<Transition.Group 
			animation={'slide up'} 
			duration={3}>
         {
         	this.state.bControlsVisible &&
				<Grid 
		      	celled
		      	centered
		      	verticalAlign='middle'
		      	onMouseMove={this.onMouseMove}
		      	style={{height:height, margin: '0px'}}
		      >		         	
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
				      <Grid.Column width={3}>
						</Grid.Column>
						<Grid.Column width={2} style={{paddingLeft: '0px'}}>
							{this.getSkipToChoiceButton()}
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
		skipToNextChoice: () => {dispatch(actions.skipToNextChoice())},
		showDecisiontree: () => {dispatch(actions.toggleDecisionTree(true))}
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceControls);
