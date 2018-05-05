import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import { Grid, Label, Button, Icon, Menu } from 'semantic-ui-react';
import ProgressBar from './ProgressBar';

class ExperienceControls extends Component {

  static propTypes = {
    // mediaOption: PropTypes.object.isRequired,
    // mediaOptionSelected: PropTypes.func.isRequired,
    // onModalFinished: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.formatSecondsString = this.formatSecondsString.bind(this);
    this.togglePaused = this.togglePaused.bind(this);
    this.toggleFullscreen = this.toggleFullscreen.bind(this);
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


	return (
	  <Grid celled>
	   	<Grid.Row  style={{zIndex: 1000}}>
		    	<Grid.Column width={2} style={{paddingRight: '0px'}}>
		    		<Button onClick={this.togglePaused} style={{marginRight: '0px'}} icon>
						<Icon name={playIconName} />
					</Button>
				</Grid.Column>
		      <Grid.Column width={10}>
					<ProgressBar 
						completed={progress}
						height={10}
					/>
				</Grid.Column>
				<Grid.Column width={2} style={{paddingLeft: '0px'}}>
					<Label style={{marginLeft: '0px'}}>
						{displayTime}
					</Label>
				</Grid.Column>
				<Grid.Column width={2} style={{paddingLeft: '0px'}}>
		    		<Button onClick={this.toggleFullscreen} style={{marginLeft: '0px'}} icon>
						<Icon name={fullscreenIconName} />
					</Button>
				</Grid.Column>
			</Grid.Row>
		</Grid>
	);
  }
}

function mapStateToProps(state) {
   return { 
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
		onFullScreenChange: (isFull) => {dispatch(actions.toggleExperienceFullScreen(isFull))}
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceControls);
