import { combineReducers } from 'redux';

let reducer = (state = {}, action) => {
	switch (action.type) {
		case 'EXPERIENCE_SELECTED':
	      return state
		      // ...state,
		      // {
		      //    id: action.id,
		      //    description: action.description,
		      //    url: action.url
		      // }
		   break;
	   case 'DISPLAY_EXPERIENCES':
	      return state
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