import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';

// import MediaOption from './MediaOption';
import Choice from './Choice';
import RMHPlayer from './RMHPlayer';
// import DecisionTree from './DecisionTree';

/* This contains the player, 
and interfaces with choices, decision trees, ect to pull together a complete experience
*/

class ExperienceManager extends Component {

	static propTypes = {
   	experience: PropTypes.object,
   	experienceData: PropTypes.object,
   	currentBranch: PropTypes.object,
   	currentChoices: PropTypes.array,
   	nextPotentialBranches: PropTypes.array
  	};

	constructor(props) {
		super(props);
		this.choiceSelected = this.choiceSelected.bind(this);
	}

	choiceSelected(inChoice)
	{
		// do this when a new choice is selected and call the action on the store...
		console.log("CHOICE SELECTED!" + inChoice.choice_identifier);
		//this.primaryPlayer.
	}

	componentDidMount()
	{
		//this.updateCurrentBranchData();
	}

	// Need a choice handler and a media option handler....
	render() {
		var choices = this.props.currentChoices.map(choice => {
	     	return <li key={choice.choice_identifier}><Choice choice={choice} choiceSelected={this.choiceSelected}></Choice></li>;
	   });

		return (
			<div>
				<div width="100%" height="50%">
					<RMHPlayer          
					ref = {player => {
		         if (player)
		         {
		            this.primaryPlayer = player;
		         }}}
		         currentBranch={this.props.currentBranch}
		         nextPotentialBranches={this.props.nextPotentialBranches}></RMHPlayer>
				</div>
		      <div>
		      	<ul>{choices}</ul>
		      </div>;
		   </div>
	   );
	}
}

function mapStateToProps(state) {
   return { 
     	experience: state.reducer.selectedExperience,
   	experienceData: state.reducer.selectedExperienceData,
   	currentBranch: state.reducer.currentBranch,
   	currentChoices: state.reducer.currentChoices,
   	nextPotentialBranches: state.reducer.nextPotentialBranches,
   };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators(actions, dispatch)
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceManager);