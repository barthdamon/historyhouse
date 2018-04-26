
let getAvailableOptions = (inOptions, inTimeElapsed) => {
	var availableOptions = [];

	inOptions.forEach(option => {
		var bWithinTimeframe = true;
		if (option.available_timeframe > -1)
		{
			let timeframe = option.time_to_present + option.available_timeframe;
			bWithinTimeframe = inTimeElapsed < timeframe;
		}

		if (option.time_to_present <= inTimeElapsed && bWithinTimeframe)
		{
			availableOptions.push(option);
		}
	});

	return availableOptions;
}

export default getAvailableOptions;
