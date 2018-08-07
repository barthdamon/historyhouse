import fetch from 'cross-fetch';


let actions = {

	//GENERAL
	setWindowDimensions: inDimensions => {
		return dispatch => {
			dispatch({
				type: 'WINDOW_SIZE_CHANGE',
				windowDimensions: inDimensions
			});
		}
	},

	// EXPERIENCE CONTROLS:
	toggleExperienceFullScreen: isFull => {
		return dispatch => {
			dispatch({
				type: 'TOGGLE_EXPERIENCE_FULLSCREEN',
				bIsExperienceFullscreen: isFull
			});
		}
	},

	skipToNextChoice: () => {
		return (dispatch, getState) => {
			//console.log("Restart experience");
			dispatch({
				type: 'SKIP_TO_NEXT_CHOICE'
			});
		}
	},

	restartExperience: () => {
		return (dispatch, getState) => {
			//console.log("Restart experience");
			dispatch({
				type: 'EXPERIENCE_LOADED',
				selectedExperience: getState().reducer.selectedExperience,
				selectedExperienceData: getState().reducer.selectedExperienceData
			});
		}
	},

	toggleExperiencePaused: inPaused => {
		return dispatch => {
			dispatch({
				type: 'TOGGLE_EXPERIENCE_PAUSED',
				bIsExperiencePaused: inPaused
			});
		}
	},

	toggleDecisionTree: (inActive, inExperiencePaused) => {
		return dispatch => {
			dispatch({
				type: 'TOGGLE_DECISION_TREE',
				bDecisionTreeActive: inActive
			});
		}
	},

	// EXPERIENCE ACTIONS:
	onPrimaryVideoDurationAcquired: (inDuration) => {
		return dispatch => {
			dispatch({
				type: 'PRIMARY_VIDEO_DURATION_ACQUIRED',
				primaryVideoDuration: inDuration
			});
		}
	},

	onPrimaryVideoUpdate: (inElapsed) => {
		return dispatch => {
			dispatch({
				type: 'PRIMARY_VIDEO_UPDATE',
				primaryVideoElapsed: inElapsed
			});
		}
	},

	onPrimaryVideoFinish: () => {
		return (dispatch, getState) => {
			let currentExperienceIdentifier = getState().reducer.selectedExperience.experience_identifier;
			let currentBranch = getState().reducer.currentBranch;
			if (currentBranch)
			{
				console.log("CURRENT BRNACH ON FINISH:");
				console.log(currentBranch);
				let resultIdentifier = currentBranch.branch_result_identifier;
				let defaultChoiceIdentifier = currentBranch.default_choice_identifier;
				if (defaultChoiceIdentifier)
				{
					console.log("have default choice identifier");
					let choice = getState().reducer.selectedExperienceData.choices[defaultChoiceIdentifier];
					if (choice)
					{
						console.log("calling choice selected!");
						dispatch(
							actions.choiceSelected(choice)
						);
					}
				}
				else if (resultIdentifier)
				{
					dispatch(
						actions.experienceResultAcquired(currentExperienceIdentifier, currentBranch.branch_identifier, resultIdentifier)
					);
				}
			}
		}
	},

	choiceSelected: (inChoice) => {
		return dispatch => {
			dispatch({
				type: 'CHOICE_SELECTED',
				selectedChoice: inChoice
			});
		}
	},

	branchSelected: (inSelectedBranch) => {
		return dispatch => {
			dispatch({
				type: 'BRANCH_SELECTED',
				selectedBranch: inSelectedBranch
			});
			dispatch(actions.toggleDecisionTree(false));
		}
	},

	resultSelected: (inResult) => {
		return (dispatch, getState) => {
			let experienceIdentifier = getState().reducer.selectedExperience.experience_identifier;
			let branchIdentifier = getState().reducer.currentBranch.branch_identifier;
			// loop through all the branches and find out which one was the one that got there...?

			dispatch(
				actions.experienceResultAcquired(experienceIdentifier, branchIdentifier, inResult.result_identifier)
			);
			dispatch(actions.toggleDecisionTree(false));
		}
	},

	mediaOptionSelected: (inOption) => {
		return dispatch => {
			dispatch({
				type: 'MEDIA_OPTION_SELECTED',
				selectedMediaOption: inOption
			});
		}
	},

	mediaDisplayFinished: () => {
		return dispatch => {
			dispatch({
				type: 'MEDIA_DISPLAY_FINISHED'
			});
		}
	},


// DISPLAYING EXPERIENCES
	getExperiences: () => {
		return dispatch => {
			//console.log("GETTING EXPERIENCES!");
			//dispatch(setLoadingTimelineState()); // Show a loading spinner
			return fetch('/experiences', {
				method: 'GET',
				headers: {'Content-Type': 'application/json', 'Accept': 'application/json'}
			})
			.then((response) => {
				if(response.status == 200)
				{
					const json = JSON.parse(response._bodyInit);
					//console.log("EXPERIENCES RETURNED!");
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
	resetSelectedExperience: () => {
		return dispatch => {
			dispatch({
				type: 'RESET_SELECTED_EXPERIENCE'
			});
		}
	},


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
					//console.log("HTTPREQUEST FAIL");
					//dispatch(setErrorLoadingTimelineState(response.json));
				}
			})
		}
	},



// EXPERIENCE RESULTS
	experienceResultAcquired: (experienceIdentifier, branchIdentifier, branchResultIdentifier) => {
		return dispatch => {
			dispatch({
				type: 'WAITING_FOR_RESULT',
			});
			var params = { experience_identifier: experienceIdentifier, branch_identifier: branchIdentifier, branch_result_identifier: branchResultIdentifier };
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
					//console.log("HTTPREQUEST FAIL");
					//dispatch(setErrorLoadingTimelineState(response.json));
				}
			})
		}
	},

};

export default actions;
