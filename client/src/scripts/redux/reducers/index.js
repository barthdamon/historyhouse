import { combineReducers } from 'redux';

import player from './player';
import getNextDataForBranch from './branchData';


let reducer = (state = {}, action) => {
	switch (action.type) {
		case 'EXPERIENCE_SELECTED':
			return Object.assign({}, state, {
	      	selectedExperienceIdentifier: action.selectedExperienceIdentifier,
   		});
			break;
		case 'EXPERIENCE_LOADED':

			let experience = action.selectedExperience;
			let experienceData = action.selectedExperienceData;

			let currentBranch = experienceData.branches[experience.starting_branch_identifier];
			let nextDataForBranch = getNextDataForBranch(currentBranch, experienceData);

      	return Object.assign({}, state, {
	      	selectedExperience: action.selectedExperience,
	      	selectedExperienceData: action.selectedExperienceData,
	      	currentBranch: currentBranch,
	      	currentChoices: nextDataForBranch.currentChoices,
	      	nextPotentialBranches: nextDataForBranch.nextPotentialBranches
   		})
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
		default:
			return state;
			break;
	}
};

const rootReducer = combineReducers({
	reducer,
	player
});

export default rootReducer;