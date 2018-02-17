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
		      // ...state,
		      // {
		      // 	experiences: action.experiences
		      // }
		   break;
	   case 'DISPLAY_DECISION_TIMELINE':
	      return Object.assign({}, state, {
		      	result: action.result,
		      	events: action.events,
		      	bHasResultData: true
      	})
	    	// return 
		    //   ...state,
		    //   {
		    //   	result: action.result,
		    //   	events: action.events,
		    //   	bHasResultData: true
		    //   }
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