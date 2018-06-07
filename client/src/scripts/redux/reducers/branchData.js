let getNextDataForBranch = (currentBranch, experienceData) => {

	var currentMediaOptions = [];
	var currentChoices = [];
	var nextPotentialBranches = [];

	currentBranch.media_option_identifiers.forEach(mediaOptionIdentifier => {
		let option = experienceData.mediaOptions[mediaOptionIdentifier];
		if (option)
		{
			currentMediaOptions.push(option);
			//console.log("PUSHING CHOICE");
		}
		else
		{
			console.log("MEDIA OPTION NOT FOUND: " + mediaOptionIdentifier);
		}
	});


	//console.log("Getting next data for branch: " + currentBranch.branch_identifier);
	currentBranch.choice_identifiers.forEach(choiceIdentifier => {
		let choice = experienceData.choices[choiceIdentifier];
		if (choice)
		{
			currentChoices.push(choice);
			//console.log("PUSHING CHOICE");
		}
		else
		{
			console.log("CHOICE NOT FOUND: " + choiceIdentifier);
		}
	});

	//console.log("PUSHING NEXT BRANCHES for " + currentBranch.branch_identifier);
	currentChoices.forEach(choice => {
	let nextBranch = experienceData.branches[choice.selected_branch_identifier];
		if (nextBranch)
		{
			nextPotentialBranches.push(nextBranch);
			//console.log("A NEXT BRANCH: " + nextBranch.branch_identifier);
		}
		else
		{
			console.log("NEXT BRANCH NOT FOUND: " + nextBranch.selected_branch_identifier);
		}
	});

	return {currentMediaOptions: currentMediaOptions, currentChoices: currentChoices, nextPotentialBranches: nextPotentialBranches};
}

export default getNextDataForBranch;