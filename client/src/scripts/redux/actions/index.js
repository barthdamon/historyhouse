import fetch from 'cross-fetch';
import dispatches from './dispatches';



// function setErrorLoadingExperiences(error)
// {
// 	return 
// 	{
// 		type: 'ERROR_LOADING_EXPERIENCES',
// 		error
// 	}
// }

let actions = {
	// getExperiences: () => {
	// 	return dispatch => {
	// 		//dispatch(setLoadingTimelineState()); // Show a loading spinner
	// 		return fetch('/experiences', {
	// 			method: 'GET',
	// 			headers: new Headers({'Content-Type': 'application/json'})
	// 		})
	// 		.then((response) => {
	// 			//dispatch(setDoneLoadingTimelineState()); // Hide loading spinner
	// 			if(response.status == 200)
	// 			{
	// 				dispatch(displayExperiences(response.json));
	// 			}
	// 			else
	// 			{ 
	// 				dispatch(setErrorLoadingExperiences(response.json));
	// 			}
	// 		})
	// 	}
	// },

	experienceSelected: (id, description, url) => {
		return {
			type: 'EXPERIENCE_SELECTED',
			id: id,
			description: description,
			url: url
		};
	},

	decisionHistoryAcquired: (decisionHistory) => {
		return dispatch => {
			var params = { decisionHistory: decisionHistory, experience: "cuban_missile_crises" };
			//dispatch(setLoadingTimelineState()); // Show a loading spinner
			return fetch('/experiencefinished', {
				method: 'POST',
				body: JSON.stringify(params), 
				headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}
			})
			.then((response) => {
				//dispatch(setDoneLoadingTimelineState()); // Hide loading spinner
				if(response.status == 200)
				{
					const json = JSON.parse(response._bodyInit);
					console.log("NON_JSONBODY: " + JSON.stringify(json));
					const jsonResult= json.result;
					console.log(jsonResult);
					console.log("NON_JSONRESULT: " + JSON.stringify(jsonResult.events));
					console.log(dispatches.displayDecisionTimeline(jsonResult));
					console.log(dispatch);
					dispatch({
						type: 'DISPLAY_DECISION_TIMELINE',
						result: jsonResult.result,
						events: jsonResult.events
					});
					//dispatch(dispatches.displayDecisionTimeline(jsonResult));
				}
				else
				{
					console.log("HTTPREQUEST FAIL");
					//dispatch(setErrorLoadingTimelineState(response.json));
				}
			})
		}
	}
};

export default actions;
