import fetch from 'cross-fetch'

function displayExperiences(experiences)
{
	return 
	{
		type: 'DISPLAY_EXPERIENCES',
		experiences
	}
}

function displayDecisionTimeline(resultData)
{
	return 
	{
		type: 'DISPLAY_DECISION_TIMELINE',
		resultData
	}
}

function setLoadingTimelineState()
{
	return 
	{
		type: 'LOADING_TIMELINE'
	}
}

function setDoneLoadingTimelineState()
{
	return 
	{
		type: 'DONE_LOADING_TIMELINE'
	}
}

//ERRORS
function setErrorLoadingTimelineState(error)
{
	return 
	{
		type: 'ERROR_LOADING_TIMELINE',
		error
	}
}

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
			//console.log(JSON.stringify(params));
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
					console.log("HTTPREQUEST SUCCESS");
					dispatch(displayDecisionTimeline(response.json));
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
