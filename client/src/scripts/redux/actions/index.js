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
	loadExperience: (inSelectedExperienceIdentifier) => {
		return dispatch => {
			//dispatch(setLoadingTimelineState()); // Show a loading spinner
			dispatch({
				type: 'EXPERIENCE_SELECTED',
				selectedExperienceIdentifier: inSelectedExperienceIdentifier,
			});

			var url = '/branches/' + inSelectedExperienceIdentifier;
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
					const experienceData = json.experienceData;
					const experience = json.experience;
					dispatch({
						type: 'EXPERIENCE_LOADED',
						selectedExperience: experience,
						selectedExperienceData: experienceData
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
	},

	choiceSelected: (inChoice) => {
		return dispatch => {
			dispatch({
				type: 'EXPERIENCE_CHOICE_SELECTED',
				selectedChoice: inChoice
			});
		}
	},

};

export default actions;
