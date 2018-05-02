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




  render() {
  	// Progress = seek time / duration...
  	// iconPauseName = video paused (new field separate from media option)
  	// let iconName = 
  	// console.log("RENDERING CONTROLS");
  	var progress = this.props.primaryVideoProgressPercentage * 100;
  	let elapsed = this.state.primaryVideoElapsed;

  	// progress = Math.round( progress );
  	// console.log(this.props.primaryVideoProgressPercentage);
  	// console.log(progress);

	return (
		<div className="column">
			<Progress 
				percent={progress}
				// progress
				size={'large'}
			/>
			<Button icon>
				<Icon name='pause' />
			</Button>
		</div>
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
     	bIsExperiencePaused: state.reducer.bIsExperiencePaused
   };
}

function mapDispatchToProps(dispatch) {
	return {
		togglePaused: () => {dispatch(actions.toggleVideoPaused(!this.props.bIsExperiencePaused))},
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceControls);
