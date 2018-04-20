import fetch from 'cross-fetch';


let actions = {

// DISPLAYING EXPERIENCES
	getExperiences: () => {
		return dispatch => {
			console.log("GETTING EXPERIENCES!");
			//dispatch(setLoadingTimelineState()); // Show a loading spinner
			return fetch('/experiences', {
				method: 'GET',
				headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}
			})
			.then((response) => {
				if(response.status == 200)
				{
					const json = JSON.parse(response._bodyInit);
					console.log("EXPERIENCES RETURNED!");
					dispatch({
						type: 'DISPLAY_EXPERIENCES',
						experiences: json.experiences
					});
				}
				else
				{ 
					//dispatch(setErrorLoadingExperiences(response.json));
				}
			})
		}
	},

// LOADING EXPERIENCES
	loadExperience: (inExperienceSelected) => {
		return dispatch => {
			//dispatch(setLoadingTimelineState()); // Show a loading spinner
			var url = '/branches/' + inExperienceSelected.experience_identifier;
			return fetch(url, {
				method: 'GET',
				headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}
			})
			.then((response) => {
				//dispatch(setDoneLoadingTimelineState()); // Hide loading spinner
				if(response.status == 200)
				{
					const json = JSON.parse(response._bodyInit);
					// console.log("NON_JSONBODY: " + JSON.stringify(json));
					const result = json.result;
					dispatch({
						type: 'EXPERIENCE_SELECTED',
						selectedExperience: inExperienceSelected,
						selectedExperienceData: result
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
	},



// EXPERIENCE RESULTS
	experienceResultAcquired: (experienceIdntifier, branchIdentifier, branchResultIdentifier) => {
		return dispatch => {
			var params = { experience_identifier: experienceIdntifier, branch_identifier: branchIdentifier, branch_result_identifier: branchResultIdentifier };
			//dispatch(setLoadingTimelineState()); // Show a loading spinner
			return fetch('/experienceFinished', {
				method: 'POST',
				body: JSON.stringify(params), 
				headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}
			})
			.then((response) => {
				//dispatch(setDoneLoadingTimelineState()); // Hide loading spinner
				if(response.status == 200)
				{
					const json = JSON.parse(response._bodyInit);
					// console.log("NON_JSONBODY: " + JSON.stringify(json));
					const result = json.result;
					dispatch({
						type: 'DISPLAY_DECISION_TIMELINE',
						result: result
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
