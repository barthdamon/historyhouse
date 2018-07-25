import { combineReducers } from 'redux';

import player from './player';
import getNextDataForBranch from './branchData';
import getAvailableOptions from './getOptions';

let reducer = (state = {}, action) => {
	let currentHistory = state.userViewingHistory;

	switch (action.type) {
		case 'RESET_SELECTED_EXPERIENCE':
		    return Object.assign({}, state, {
      		primaryVideoProgressPercentage: 0,
      		primaryVideoElapsed: 0,
      		bIsExperiencePaused: true,
      		bDecisionTreeActive: false,
      		result: null,
      		skipToTime: null,
      		currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
	      	selectedExperience: null,
	      	selectedExperienceData: null,
	      	rootExperienceBranch: null,
	      	currentBranch: null,
	      	currentChoices: [],
	      	currentMediaOptions: [],
	      	nextPotentialBranches: []
   		})
		   break;
		case 'EXPERIENCE_LOADED':
			console.log("EXPERIENCE LOADING");
			let experience = action.selectedExperience;
			let experienceData = action.selectedExperienceData;

			let currentBranch = experienceData.branches[experience.starting_branch_identifier];
			let nextDataForBranch = getNextDataForBranch(currentBranch, experienceData);

			//console.log("next data for banch: " + nextDataForBranch);
			//console.log("next choices for banch: " + nextDataForBranch.currentChoices);
      	return Object.assign({}, state, {
      		primaryVideoProgressPercentage: 0,
      		primaryVideoElapsed: 0,
      		bIsExperiencePaused: true,
      		bDecisionTreeActive: false,
      		result: null,
      		skipToTime: null,
      		currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
				userViewingHistory: [currentBranch],
	      	selectedExperience: action.selectedExperience,
	      	selectedExperienceData: action.selectedExperienceData,
	      	rootExperienceBranch: currentBranch,
	      	currentBranch: currentBranch,
	      	currentChoices: nextDataForBranch.currentChoices,
	      	currentMediaOptions: nextDataForBranch.currentMediaOptions,
	      	nextPotentialBranches: nextDataForBranch.nextPotentialBranches
   		})
		   break;
		case 'EXPERIENCE_SELECTED':
			return Object.assign({}, state, {
	      	selectedExperienceIdentifier: action.selectedExperienceIdentifier,
	      	bLoadingViewShowing: true
   		});
			break;
	   case 'DISPLAY_EXPERIENCES':
	      return Object.assign({}, state, {
		      availableExperiences: action.experiences,
		      bLoadingViewShowing: false
      	})
		   break;
	   case 'DISPLAY_DECISION_TIMELINE':
	      return Object.assign({}, state, {
		      result: action.result,
		      bLoadingViewShowing: false
      	})
		   break;

		// Player Controls
		case 'TOGGLE_EXPERIENCE_FULLSCREEN':
			return Object.assign({}, state, {
	      	bIsExperienceFullscreen: action.bIsExperienceFullscreen,
	      	bLoadingViewShowing: false
      	})
			break;
		case 'SKIP_TO_NEXT_CHOICE':

			var choiceTime = 0;
			var choices = state.currentChoices;
			choices.sort((choiceA, choiceB) => {
				return choiceA.time_to_present < choiceB.time_to_present;
			})

			let skipTime = choices[0].time_to_present - 8;

			return Object.assign({}, state, {
				skipToTime: skipTime
      	})
			break;		
		case 'TOGGLE_EXPERIENCE_PAUSED':
			return Object.assign({}, state, {
	      	bIsExperiencePaused: action.bIsExperiencePaused
      	})
			break;
		 // PLAYER
		case 'PRIMARY_VIDEO_DURATION_ACQUIRED':
			return Object.assign({}, state, {
	      	primaryVideoDuration: action.primaryVideoDuration
      	})
			break;
		case 'PRIMARY_VIDEO_UPDATE':
			// Most important function in the reducer.
			let elapsed = action.primaryVideoElapsed;
			if (elapsed <= 0) {
				//return state;
			}

			var progress = 0;
			//console.log("Primary duration: " + state.primaryVideoDuration);
			if (state.primaryVideoDuration)
			{
				progress = elapsed / state.primaryVideoDuration;
			}
			//console.log("Primary video progress: " + progress);

			let availableChoices = getAvailableOptions(state.currentChoices, elapsed);
			let availableMediaOptions = getAvailableOptions(state.currentMediaOptions, elapsed);

			//console.log("available media options: " + availableMediaOptions);
			return Object.assign({}, state, {
				primaryVideoProgressPercentage: progress,
	      	primaryVideoElapsed: elapsed,
	      	currentAvailableChoices: availableChoices,
	      	currentAvailableMediaOptions: availableMediaOptions,
	      	bLoadingViewShowing: false,
	      	skipToTime: null
      	})
			break;
		case 'PRIMARY_VIDEO_FINISH':
			// // If branch has default choice, select it.
			// // If branch has a result id, then call out that the timeline is finished...
			// let elapsed = action.primaryVideoElapsed;
			// let availableChoices = getAvailableOptions(state.currentChoices, elapsed);
			// let availableMediaOptions = getAvailableOptions(state.currentMediaOptions, elapsed);

			// console.log("available media options: " + availableMediaOptions);
			return Object.assign({}, state, {
	      	// primaryVideoElapsed: elapsed,
	      	// currentAvailableChoices: availableChoices,
	      	// currentAvailableMediaOptions: availableMediaOptions
      	})
			break;
		case 'BRANCH_SELECTED':
			let nextBranchData = getNextDataForBranch(action.selectedBranch, state.selectedExperienceData);


			currentHistory.push(action.selectedBranch);

			console.log("Next branch selected: " + JSON.stringify(action.selectedBranch));
			return Object.assign({}, state, {
				currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
	      	currentBranch: action.selectedBranch,
	      	userViewingHistory: currentHistory,
	      	currentChoices: nextBranchData.currentChoices,
	      	currentMediaOptions: nextBranchData.currentMediaOptions,
	      	nextPotentialBranches: nextBranchData.nextPotentialBranches,
	      	bIsExperiencePaused: true,
	      	result: null
      	})
			break;
		case 'CHOICE_SELECTED':
			let newBranch = state.selectedExperienceData.branches[action.selectedChoice.selected_branch_identifier];
			let choiceNextBranchData = getNextDataForBranch(newBranch, state.selectedExperienceData);

			currentHistory.push(newBranch);

			return Object.assign({}, state, {
				currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
				userViewingHistory: currentHistory,
	      	currentBranch: newBranch,
	      	currentChoices: choiceNextBranchData.currentChoices,
	      	currentMediaOptions: choiceNextBranchData.currentMediaOptions,
	      	nextPotentialBranches: choiceNextBranchData.nextPotentialBranches
      	})
			break;
		case 'MEDIA_OPTION_SELECTED':
			return Object.assign({}, state, {
				selectedMediaOption: action.selectedMediaOption
       	})
			break;
		case 'MEDIA_DISPLAY_FINISHED':
			return Object.assign({}, state, {
				selectedMediaOption: null
       	})
			break;

		case 'TOGGLE_DECISION_TREE':
			const bShowLoading = state.result == null && !action.bDecisionTreeActive;
			return Object.assign({}, state, {
				bDecisionTreeActive: action.bDecisionTreeActive,
				bIsExperiencePaused: true,
				// bLoadingViewShowing: bShowLoading
       	})
       	break;

       case 'WINDOW_SIZE_CHANGE':
			return Object.assign({}, state, {
				windowDimensions: action.windowDimensions
       	})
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