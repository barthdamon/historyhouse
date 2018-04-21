import { combineReducers } from 'redux';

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
			var currentChoices = [];
			var nextPotentialBranches = [];
			console.log("Current branch: " + currentBranch.branch_identifier);
			currentBranch.choice_identifiers.forEach(choiceIdentifier => {
				let choice = experienceData.choices[choiceIdentifier];
				if (choice)
				{
					currentChoices.push(choice);
					//console.log("PUSHING CHOICE");
				}
				else
				{
					console.log("CHOICE NOT FOUND: " + choiceIdentifier);
				}
			});

			currentChoices.forEach(choice => {
				let nextBranch = experienceData.branches[choice.selected_branch_identifier];
				if (nextBranch)
				{
					nextPotentialBranches.push(nextBranch);
					//console.log("PUSHING NEXT BRANCH");
				}
				else
				{
					console.log("NEXT BRANCH NOT FOUND: " + nextBranch.selected_branch_identifier);
				}
			});

      	return Object.assign({}, state, {
	      	selectedExperience: action.selectedExperience,
	      	selectedExperienceData: action.selectedExperienceData,
	      	currentBranch: currentBranch,
	      	currentChoices: currentChoices,
	      	nextPotentialBranches: nextPotentialBranches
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
		case 'EXPERIENCE_CHOICE_SELECTED':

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