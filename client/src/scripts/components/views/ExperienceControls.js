import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import { Grid, Label, Progress, Button, Icon, Menu } from 'semantic-ui-react';

class ExperienceControls extends Component {

  static propTypes = {
    // mediaOption: PropTypes.object.isRequired,
    // mediaOptionSelected: PropTypes.func.isRequired,
    // onModalFinished: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.formatSecondsString = this.formatSecondsString.bind(this);
  }

	togglePaused()
	{
		console.log("Toggling experience paused");
		this.props.toggleExperiencePaused(!this.props.bIsExperiencePaused);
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
  	// Progress = seek time / duration...
  	// iconPauseName = video paused (new field separate from media option)
  	// let iconName = 
  	// console.log("RENDERING CONTROLS");
  	var progress = this.props.primaryVideoProgressPercentage * 100;
  	let elapsed = this.props.primaryVideoElapsed;
  	let displayTime = this.formatSecondsString(elapsed);

  	let currentIconName = this.props.bIsExperiencePaused ? 'play' : 'pause';

	return (
	  <Grid celled>
	   	<Grid.Row>
		    	<Grid.Column width={2} style={{paddingRight: '0px'}}>
		    		<Button onClick={this.togglePaused.bind(this)} style={{marginRight: '0px'}} icon>
						<Icon name={currentIconName} />
					</Button>
				</Grid.Column>
		      <Grid.Column width={12}>
					<Progress 
						percent={progress}
						// progress
						size={'medium'}
					/>
				</Grid.Column>
				<Grid.Column width={2} style={{paddingLeft: '0px'}}>
					<Label style={{marginLeft: '0px'}}>
						{displayTime}
					</Label>
				</Grid.Column>
			</Grid.Row>
		</Grid>
	);
  }
}

/*			<Button
		      icon='undo'
		      label={{ as: 'a', basic: true, content: '2,048' }}
		      labelPosition='bottom'
		   />
			<Button
		      icon='redo'
		      label={{ as: 'a', basic: true, content: '2,048' }}
		      labelPosition='bottom'
		   />*/


function mapStateToProps(state) {
   return { 
     	primaryVideoProgressPercentage: state.reducer.primaryVideoProgressPercentage,
     	primaryVideoElapsed: state.reducer.primaryVideoElapsed,
     	currentBranch: state.reducer.currentBranch,
     	currentMediaOptions: state.reducer.currentMediaOptions,
     	currentChoices: state.reducer.currentChoices,
     	bIsExperiencePaused: state.reducer.bIsExperiencePaused
   };
}

function mapDispatchToProps(dispatch) {
	return {
		toggleExperiencePaused: (inPaused) => {dispatch(actions.toggleExperiencePaused(inPaused))},
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceControls);
