import getNextDataForBranch from './branchData';

let getAvailableChoices = (inCurrentChoices, inCurrentlyAvailableChoices, inTimeElapsed) => {
	var availableChoices = inCurrentlyAvailableChoices != null ? inCurrentlyAvailableChoices : [];
	inCurrentChoices.forEach(choice => {
		let alreadyAvailable = inCurrentlyAvailableChoices.includes(choice);
		if (choice.time_to_present <= inTimeElapsed && !alreadyAvailable)
		{
			availableChoices.push(choice);
		}
	});
	return availableChoices;
};


let playerReducer = (state = {}, action) => {
	switch (action.type) {
		case 'PRIMARY_VIDEO_DURATION_ACQUIRED':
			return Object.assign({}, state, {
	      	primaryVideoDuration: action.primaryVideoDuration,
      	})
			break;
		case 'PRIMARY_VIDEO_UPDATE':
			// Most important function in the reducer.
			// On update looks for next available choices, ect
			// should also probably deal with looping, choice expiration, ect...
			//let timeRemaining = state.primaryVideoDuration - action.primaryVideoElapsed;
			let elapsed = action.primaryVideoElapsed;
			console.log("Video elapsed: " + elapsed);
			console.log("current choices: " + state.currentChoices);
			let availableChoices = getAvailableChoices(state.currentChoices, state.currentAvailableChoices, elapsed);

			// availableChoices.f
			// availableChoices.push(action.newAvailableChoice);

			// var availableMediaOptions = state.currentAvailableMediaOptions;
			// availableMediaOptions.push(action.newAvailableMediaOption);

			return Object.assign({}, state, {
	      	primaryVideoElapsed: elapsed,
	      	currentAvailableChoices: availableChoices,
	      	// currentAvailableMediaOptions: availableMediaOptions,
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
}

export default playerReducer;