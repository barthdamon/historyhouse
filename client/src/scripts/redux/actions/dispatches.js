
let dispatches = {

	displayDecisionTimeline(resultData)
	{
		return 
		{
			type: 'DISPLAY_DECISION_TIMELINE',
			resultData.result,
			resultData.events
		}
	},

	displayExperiences(experiences)
	{
		return 
		{
			type: 'DISPLAY_EXPERIENCES',
			experiences
		}
	},

	setLoadingTimelineState()
	{
		return 
		{
			type: 'LOADING_TIMELINE'
		}
	},

	setDoneLoadingTimelineState()
	{
		return 
		{
			type: 'DONE_LOADING_TIMELINE'
		}
	},

	setErrorLoadingTimelineState(error)
	{
		return 
		{
			type: 'ERROR_LOADING_TIMELINE',
			error
		}
	}
};



export default dispatches;