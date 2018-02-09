import { combineReducers } from 'redux';

let reducer = (state = {}, action) => {
	switch (action.type) {
		case 'EXPERIENCE_SELECTED':
	      return [
		      ...state,
		      {
		         id: action.id,
		         description: action.description,
		         url: action.url
		      }
		   ]
		   break;
	   case 'DISPLAY_EXPERIENCES':
	      return [
		      ...state,
		      {
		      	experiences: action.experiences
		      }
		   ]
		   break;
	   case 'DISPLAY_DECISION_TIMELINE':
	      return [
		      ...state,
		      {
		      	resultData: action.resultData
		      }
		   ]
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