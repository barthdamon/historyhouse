import { combineReducers } from 'redux';

import player from './player';
import getNextDataForBranch from './branchData';

let getAvailableChoices = (inCurrentChoices, inCurrentlyAvailableChoices, inTimeElapsed) => {
	var availableChoices = [];
	if (inCurrentlyAvailableChoices)
	{
		Array.prototype.push.apply(availableChoices, inCurrentlyAvailableChoices);
	}
	inCurrentChoices.forEach(choice => {
		let alreadyAvailable = inCurrentlyAvailableChoices.includes(choice);
		console.log("Choice already included" + alreadyAvailable);
		if (choice.time_to_present <= inTimeElapsed && !alreadyAvailable)
		{
			availableChoices.push(choice);
			console.log("Adding new available choice");
		}
	});
	return availableChoices;
};


let reducer = (state = {}, action) => {
	switch (action.type) {
		case 'EXPERIENCE_LOADED':

			let experience = action.selectedExperience;
			let experienceData = action.selectedExperienceData;

			let currentBranch = experienceData.branches[experience.starting_branch_identifier];
			let nextDataForBranch = getNextDataForBranch(currentBranch, experienceData);

			console.log("next data for banch: " + nextDataForBranch);
			console.log("next choices for banch: " + nextDataForBranch.currentChoices);
      	return Object.assign({}, state, {
      		currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
	      	selectedExperience: action.selectedExperience,
	      	selectedExperienceData: action.selectedExperienceData,
	      	currentBranch: currentBranch,
	      	currentChoices: nextDataForBranch.currentChoices,
	      	nextPotentialBranches: nextDataForBranch.nextPotentialBranches
   		})
		   break;
		case 'EXPERIENCE_SELECTED':
			return Object.assign({}, state, {
	      	selectedExperienceIdentifier: action.selectedExperienceIdentifier,
   		});
			break;
	   case 'DISPLAY_EXPERIENCES':
	      return Object.assign({}, state, {
		      availableExperiences: action.experiences
      	})
		   break;
	   case 'DISPLAY_DECISION_TIMELINE':
	      return Object.assign({}, state, {
	      	bHasResultData: true,
		      result: action.result
      	})
		   break;




		// case 'PRIMARY_VIDEO_DURATION_ACQUIRED':
		// 	return Object.assign({}, state, {
	 //      	primaryVideoDuration: action.primaryVideoDuration,
  //     	})
		// 	break;
		case 'PRIMARY_VIDEO_UPDATE':
			// Most important function in the reducer.
			// On update looks for next available choices, ect
			// should also probably deal with looping, choice expiration, ect...
			//let timeRemaining = state.primaryVideoDuration - action.primaryVideoElapsed;
			let elapsed = action.primaryVideoElapsed;
			// console.log("Video elapsed: " + elapsed);
			// console.log("current branch: " + state.currentBranch);
			// console.log("current choices: " + state.currentChoices);
			let availableChoices = getAvailableChoices(state.currentChoices, state.currentAvailableChoices, elapsed);
			console.log("availableChoices: " + availableChoices);
			// availableChoices.f
			// availableChoices.push(action.newAvailableChoice);

			// var availableMediaOptions = state.currentAvailableMediaOptions;
			// availableMediaOptions.push(action.newAvailableMediaOption);

			return Object.assign({}, state, {
	      	primaryVideoElapsed: elapsed,
	      	currentAvailableChoices: availableChoices
      	})
			break;
		case 'CHOICE_SELECTED':
			let newBranch = state.selectedExperienceData.branches[action.selectedChoice.selected_branch_identifier];
			let choiceNextBranchData = getNextDataForBranch(newBranch, state.selectedExperienceData);

			return Object.assign({}, state, {
				currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
	      	currentBranch: newBranch,
	      	currentChoices: choiceNextBranchData.currentChoices,
	      	nextPotentialBranches: choiceNextBranchData.nextPotentialBranches
      	})
			break;
		 case 'MEDIA_OPTION_SELECTED':
			// let newBranch = state.selectedExperienceData.branches[action.selectedChoice.selected_branch_identifier];
			// let choiceNextBranchData = getNextDataForBranch(newBranch, state.selectedExperienceData);

			// return Object.assign({}, state, {
	  //     	currentBranch: newBranch,
	  //     	currentChoices: choiceNextBranchData.currentChoices,
	  //     	nextPotentialBranches: choiceNextBranchData.nextPotentialBranches
   //    	})
			break;


		default:
			return state;
			break;
	}
};

const rootReducer = combineReducers({
	reducer
});

export default rootReducer;