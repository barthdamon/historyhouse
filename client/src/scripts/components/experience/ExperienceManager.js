import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';

import RMHPlayer from './player/RMHPlayer';
import DecisionTree from './tree/DecisionTree';

import Choice from './Choice';
import MediaOption from './MediaOption';
import MediaDisplay from './MediaDisplay';


/* This contains the player, 
and interfaces with choices, decision trees, ect to pull together a complete experience
*/

class ExperienceManager extends Component {

	static propTypes = {
   	experience: PropTypes.object,
   	experienceData: PropTypes.object,
   	currentBranch: PropTypes.object,
   	selectedMediaOption: PropTypes.object,
   	currentAvailableChoices: PropTypes.array,
   	currentAvailableMediaOptions: PropTypes.array,
   	nextPotentialBranches: PropTypes.array,
   	choiceSelected: PropTypes.func
  	};

	constructor(props) {
		super(props);
		this.onUpdate = this.props.onUpdate.bind(this);
		this.onDurationAcquired = this.props.onDurationAcquired.bind(this);
		this.onFinished = this.props.onFinished.bind(this);
		this.getAvailableChoices.bind(this);
		this.getAvailableMediaOptions.bind(this);
	}

	choiceSelected(inChoice)
	{
		// do this when a new choice is selected and call the action on the store...
		console.log("CHOICE SELECTED!" + inChoice.choice_identifier);
		//this.primaryPlayer.
		this.props.choiceSelected(inChoice);
	}

	mediaOptionSelected(inMediaOption)
	{
		// do this when a new choice is selected and call the action on the store...
		console.log("MEDIA OPTION SELECTED!" + inMediaOption.media_option_identifier);
		this.props.mediaOptionSelected(inMediaOption);
	}

	componentDidMount()
	{
		//this.updateCurrentBranchData();
	}

	getAvailableChoices(inAvailableChoices)
	{
		if (this.props.selectedMediaOption)
	   {
	   	return <div></div>
	   }

		var choices = inAvailableChoices.map(choice => {
			// console.log("Mapping available choices");
	     	return <li key={choice.choice_identifier}><Choice choice={choice} choiceSelected={this.choiceSelected.bind(this)}/></li>;
	   });
	   return choices;
	}

	getAvailableMediaOptions(inAvailableMediaOptions)
	{
		if (this.props.selectedMediaOption)
	   {
	   	return <div></div>
	   }

		var options = inAvailableMediaOptions.map(option => {
			// console.log("Mapping available media options");
	     	return <li key={option.media_option_identifier}><MediaOption mediaOption={option} mediaOptionSelected={this.mediaOptionSelected.bind(this)}/></li>;
	   });

	   return options;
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

		var mediaOptionDivStyle = {
			position: 'absolute',
			marginTop: '200px',
			zIndex: '2147483646',
			height: '100px',
			width: '500px'
		}

		var choiceDivStyle = {
			position: 'absolute',
			// this z-index supposed to overlay on fullscreen videos?
			zIndex: '2147483646',
			height: '300px',
			width: '500px'
		}

		var playerDivStyle = {
			'zIndex': '1'
		}

// When media object is selected, still render everything. pass the selected media object to RMH player
// for it to pause the primary player and play (in the background) the audio for the selected media option
// TODO: might want the rmh player to load mediaOption background sounds while playing dynamically...
// How many media options will be presented at once? Probably only ever one....

		return (
			<div>
				<div id= "decisionTree">
					<DecisionTree
						experienceData={this.props.experienceData} 
						rootExperienceBranch={this.props.rootExperienceBranch}
						currentBranch={this.props.currentBranch}
						userHistory={{}}
						onBranchSelected={this.props.branchSelected.bind(this)}
						onResultSelected={this.props.resultSelected.bind(this)}
					/>
				</div>

		   </div>
	   );
	}
}

				/*<div id="rmh-player-container">
					<div width="100%" height="50%" style={playerDivStyle}>
						<RMHPlayer          
							ref = {player => {
				         if (player)
				         {
				            this.primaryPlayer = player;
				         }}}
				         currentBranch={this.props.currentBranch}
				         onUpdate={this.onUpdate}
				         onDuration={this.onDurationAcquired}
				         onFinished={this.onFinished}
				         nextPotentialBranches={this.props.nextPotentialBranches}
				         selectedMediaOption={this.props.selectedMediaOption}
				      />
					</div>
					<div style={choiceDivStyle}>
			      	<ul>{this.getAvailableChoices(this.props.currentAvailableChoices)}</ul>
			      </div>
			      <div style={mediaOptionDivStyle}>
			      	<ul>{this.getAvailableMediaOptions(this.props.currentAvailableMediaOptions)}</ul>
			      </div>
		      </div>
		      <div>
		      	<MediaDisplay selectedMediaOption={this.props.selectedMediaOption} onModalFinished={this.props.mediaDisplayFinished.bind(this)}/> 
		      </div>*/





function mapStateToProps(state) {
   return { 
     	experience: state.reducer.selectedExperience,
   	experienceData: state.reducer.selectedExperienceData,
   	rootExperienceBranch: state.reducer.rootExperienceBranch,
   	currentBranch: state.reducer.currentBranch,
   	currentAvailableChoices: state.reducer.currentAvailableChoices,
   	currentAvailableMediaOptions: state.reducer.currentAvailableMediaOptions,
   	nextPotentialBranches: state.reducer.nextPotentialBranches,
   	selectedMediaOption: state.reducer.selectedMediaOption
   	// Props that logic in reducer decides:
   };
}

function mapDispatchToProps(dispatch) {
	return {
		onUpdate: (elapsed) => {dispatch(actions.onPrimaryVideoUpdate(elapsed))},
		onDurationAcquired: (duration) => {dispatch(actions.onPrimaryVideoDurationAcquired(duration))},
		choiceSelected: (choice) => {dispatch(actions.choiceSelected(choice))},
		mediaOptionSelected: (mediaOption) => {dispatch(actions.mediaOptionSelected(mediaOption))},
		mediaDisplayFinished: () => {dispatch(actions.mediaDisplayFinished())},
		branchSelected: (branch) => {dispatch(actions.branchSelected(branch))},
		resultSelected: (result, branch) => {dispatch(actions.resultSelected(result, branch))},
		onFinished: () => {dispatch(actions.onPrimaryVideoFinish())},
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceManager);