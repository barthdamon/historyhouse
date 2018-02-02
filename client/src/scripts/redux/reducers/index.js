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
		default:
		return state;
	}
};

const rootReducer = combineReducers({
	reducer
});

export default rootReducer;
