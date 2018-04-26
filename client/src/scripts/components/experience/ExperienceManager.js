import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';

import RMHPlayer from './RMHPlayer';
import Choice from './Choice';
import MediaOption from './MediaOption';
import MediaDisplay from './MediaDisplay';
// import DecisionTree from './DecisionTree';

/* This contains the player, 
and interfaces with choices, decision trees, ect to pull together a complete experience
*/

class ExperienceManager extends Component {

	static propTypes = {
   	experience: PropTypes.object,
   	experienceData: PropTypes.object,
   	currentBranch: PropTypes.object,
   	currentAvailableChoices: PropTypes.array,
   	nextPotentialBranches: PropTypes.array,
   	choiceSelected: PropTypes.func
  	};

	constructor(props) {
		super(props);
		this.onUpdate = this.props.onUpdate.bind(this);
		this.onDurationAcquired = this.props.onDurationAcquired.bind(this);
	}

	choiceSelected(inChoice)
	{
		// do this when a new choice is selected and call the action on the store...
		console.log("CHOICE SELECTED!" + inChoice.choice_identifier);
		//this.primaryPlayer.
		this.props.choiceSelected(inChoice);
		this.getAvailableChoices.bind(this);
	}

	componentDidMount()
	{
		//this.updateCurrentBranchData();
	}

	getAvailableChoices(inAvailableChoices)
	{
		var choices = inAvailableChoices.map(choice => {
			console.log("Mapping available choices");
	     	return <li key={choice.choice_identifier}><Choice choice={choice} choiceSelected={this.choiceSelected.bind(this)}></Choice></li>;
	   });
	   return choices;
	}

	// Need a choice handler and a media option handler....
	render() {
		console.log("RERENDERING EXPERIENCE MANAGER");
		// var choices = <div></div>
		// if (this.props.currentAvailableChoices)
		// {
		// 	choices = this.props.currentAvailableChoices.map(choice => {
		// 		console.log("Mapping available choices");
		//      	return <li key={choice.choice_identifier}><Choice choice={choice} choiceSelected={this.choiceSelected.bind(this)}></Choice></li>;
		//    });
		// }

		var choiceDivStyle = {
			position: 'absolute',
			zIndex: '300000',
			height: '300px',
			width: '500px'
		}

		var playerDivStyle = {
			'zIndex': '1'
		}

		return (
			<div>
				<div width="100%" height="50%" style={playerDivStyle}>
					<RMHPlayer          
						ref = {player => {
			         if (player)
			         {
			            this.primaryPlayer = player;
			         }}}
			         currentBranch={this.props.currentBranch}
			         nextPotentialBranches={this.props.nextPotentialBranches}
			         onUpdate={this.onUpdate}
			         onDuration={this.onDurationAcquired}
			      />
				</div>
		      <div style={choiceDivStyle}>
		      	<ul>{this.getAvailableChoices(this.props.currentAvailableChoices)}</ul>
		      </div>
		   </div>
	   );
	}
}

function mapStateToProps(state) {
   return { 
     	experience: state.reducer.selectedExperience,
   	experienceData: state.reducer.selectedExperienceData,
   	currentBranch: state.reducer.currentBranch,
   	currentAvailableChoices: state.reducer.currentAvailableChoices,
   	currentAvailableMediaOptions: state.reducer.currentAvailableMediaOptions,
   	nextPotentialBranches: state.reducer.nextPotentialBranches
   	// Props that logic in reducer decides:
   };
}

function mapDispatchToProps(dispatch) {
	return {
		onUpdate: (elapsed) => {dispatch(actions.onPrimaryVideoUpdate(elapsed))},
		onDurationAcquired: (duration) => {dispatch(actions.onPrimaryVideoDurationAcquired(duration))},
		choiceSelected: (choice) => {dispatch(actions.choiceSelected(choice))},
		mediaOptionSelected: (mediaOption) => {dispatch(actions.mediaOptionSelected(mediaOption))},
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceManager);