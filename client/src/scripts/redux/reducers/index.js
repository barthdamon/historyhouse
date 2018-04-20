import { combineReducers } from 'redux';

let reducer = (state = {}, action) => {
	switch (action.type) {
		case 'EXPERIENCE_SELECTED':
	      return state
	      	return Object.assign({}, state, {
		      	selectedExperience: action.selectedExperience,
		      	selectedExperienceData: action.selectedExperienceData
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
	reducer
});

export default rootReducer;