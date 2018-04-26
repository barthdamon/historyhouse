let getNextDataForBranch = ((currentBranch, experienceData) => {
	var currentChoices = [];
	var nextPotentialBranches = [];
	console.log("Current branch: " + currentBranch.branch_identifier);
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

	currentChoices.forEach(choice => {
	let nextBranch = experienceData.branches[choice.selected_branch_identifier];
		if (nextBranch)
		{
			nextPotentialBranches.push(nextBranch);
			//console.log("PUSHING NEXT BRANCH");
		}
		else
		{
			console.log("NEXT BRANCH NOT FOUND: " + nextBranch.selected_branch_identifier);
		}
	});

	return {currentChoices: currentChoices, nextPotentialBranches: nextPotentialBranches};
})

export default getNextDataForBranch;