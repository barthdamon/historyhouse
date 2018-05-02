import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import { Progress, Button, Icon, Menu } from 'semantic-ui-react';

class ExperienceControls extends Component {

  static propTypes = {
    // mediaOption: PropTypes.object.isRequired,
    // mediaOptionSelected: PropTypes.func.isRequired,
    // onModalFinished: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
  }

	togglePaused()
	{
		console.log("Toggling experience paused");
		this.props.toggleExperiencePaused(!this.props.bIsExperiencePaused);
	}

  render() {
  	// Progress = seek time / duration...
  	// iconPauseName = video paused (new field separate from media option)
  	// let iconName = 
  	// console.log("RENDERING CONTROLS");
  	var progress = this.props.primaryVideoProgressPercentage * 100;
  	let elapsed = this.props.primaryVideoElapsed;

  	// progress = Math.round( progress );
  	// console.log(this.props.primaryVideoProgressPercentage);
  	// console.log(progress);
  	let currentIconName = this.props.bIsExperiencePaused ? 'play' : 'pause';

	return (
		<div className="column">
			<Progress 
				percent={progress}
				// progress
				size={'large'}
			/>
			<Button onClick={this.togglePaused.bind(this)} icon>
				<Icon name={currentIconName} />
			</Button>

		</div>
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
