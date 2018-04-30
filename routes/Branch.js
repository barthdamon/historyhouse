'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');
var Branch = require('../models/BranchSchema.js');
var Choice = require('../models/ChoiceSchema.js');
var MediaOption = require('../models/MediaOptionSchema.js');
var Result = require('../models/ResultSchema.js');

// Branch
	// Choice
		// Branch
			// Choice
				// Branch
// function getNextBranchesForBranch(currentBranch, inBranchData, inChoiceData)
// {
// 	var currentChoices = [];
// 	var nextPotentialBranches = [];

// 	// Get this branches choices
// 	console.log("Current branch: " + currentBranch.branch_identifier);
// 	currentBranch.choice_identifiers.forEach(choiceIdentifier => {
// 		let choice = experienceData.choices[choiceIdentifier];
// 		if (choice)
// 		{
// 			currentChoices.push(choice);
// 		}
// 		else
// 		{
// 			console.log("CHOICE NOT FOUND: " + choiceIdentifier);
// 		}
// 	});

// 	// get the branches for each of these choices
// 	currentChoices.forEach(choice => {
// 	let nextBranch = experienceData.branches[choice.selected_branch_identifier];
// 		if (nextBranch)
// 		{
// 			nextPotentialBranches.push(nextBranch);
// 			//console.log("PUSHING NEXT BRANCH");
// 		}
// 		else
// 		{
// 			console.log("NEXT BRANCH NOT FOUND: " + nextBranch.selected_branch_identifier);
// 		}
// 	});

// 	return nextPotentialBranches;
// }

// function getBranchLength(inParentBranches, inBranch, inBranchData, inChoiceData)
// {
// 	// go through each child and get the childs length then set the branch recursively upwards as the loops finish

// 	// this will just keep fucking stacking. do we pass an object for the final number? yeah
// 	// at the end return the current length

// 	// if nextPotential branches are nil then return all the way back...
// 	inParentBranches.forEach(branch => {
// 		if (branch.branch_length)
// 		{
// 			++branch.branch_length;
// 		}
// 		else
// 		{
// 			branch.branch_length = 1;
// 		}
// 	});

// 	let nextBranches = getNextBranchesForBranch(numberOfBranches);
// 	// Need to know the longest chain of each parent. Not the spread
// 	// well if each branch has it's parent then we can figure that out right?
// 	// after getting each branches branch count, loop through again and determine the parent with the highest count
// 	// well we want the one that goes the deepest. But they all go two. so technically depth vs breadth doesn't actually matter
// 	// cause the count will be all that matters? Well no because then one could have a branch that goes on really far the other 
// 	// one that just splits sooner


// 	// don't want the raw count... actually want the depth of the branch here. 
// 	// And then that is also determined by how short the other's branches are. maybe it's branches end way before the other one...
// 	// does it have to be so big up front?


// }

// function formatBranchDisplay(inExperience, inBranchData, inChoiceData) {
// 	// get the starting branch and just call get branch length...
// 	// then it will go through all of it's choices and eventually determine 

// 	// maybe pass in an array of parents. Then the node will essentially bump all of it's parents lengthes every time.
// 	// the branches add themselves to the parent array

// 	let StartingBranch = inBranchData[inExperience.starting_branch_identifier];
// 	getBranchLength([StartingBranch], StartingBranch, inBranchData, inChoiceData);

// 	// after this might have to go through inBranchData and set its number on each of them? hopefully not...


// 	// if we do this recursivley call this once and all the branches set themselves.
// 	// assuming 45 degree angles here...
// 	// increments of 1 multiplied on the front end
// 	// say it starts at 0,0
// 	// move left right
// 	// with 45 degrees we are essentially traversing one unit
// 	// foreach branch - go through and find the longest choice route.
// 	// whichever is longer, set the distance wide to that.
// 	// then go through each branch and get its choice branhces and do the same thing for it's choice brnahces.
// }

exports.getBranchesForExperience = function(req, res) {
	let experienceIdentifier = req.params.experienceId;
	// // Just query redux for branches/choices with given identifiers. 
	// // Probably want to index them by key when sending them down here so we don't need to loop through...
	var experienceData = {};
	var selectedExperience = {};
	var choiceIdentifiers = [];
	var mediaOptionIdentifiers = [];
	var resultIdentifiers = [];

	Experience.findOne({ experience_identifier: experienceIdentifier }).exec()
	.then(experience => {
			selectedExperience = experience;
			return Branch.find({ experience_identifier: experienceIdentifier }).exec()
		})
		.then(branches => {
			experienceData.branches = {};
			branches.forEach(branch => {
				Array.prototype.push.apply(choiceIdentifiers, branch.choice_identifiers);
				Array.prototype.push.apply(mediaOptionIdentifiers, branch.media_option_identifiers);
				if (branch.branch_result_identifier)
				{
					resultIdentifiers.push(branch.branch_result_identifier);
				}
				experienceData.branches[branch.branch_identifier] = branch;
			});
			return Choice.find({choice_identifier : { $in: choiceIdentifiers } }).exec()
		})
		.then(choices => {
			experienceData.choices = {};
			choices.forEach(choice => {
				experienceData.choices[choice.choice_identifier] = choice;
			});
			return MediaOption.find({media_option_identifier: { $in: mediaOptionIdentifiers }}).exec()
		})
		.then(mediaOptions => {
			experienceData.mediaOptions = {};
			mediaOptions.forEach(option => {
				experienceData.mediaOptions[option.media_option_identifier] = option;
			});

			return Result.find({result_identifier: { $in: resultIdentifiers }}).exec()
		})
		.then(results => {
			experienceData.results = {};
			results.forEach(result => {
				experienceData.results[results.result_identifier] = result;
			});

			// let branchDisplay = formatBranchDisplay(experienceData.branches, experienceData.choices);
			res.status(200).json({experienceData: experienceData, experience: selectedExperience});
		})
		.catch(err => {
			console.log("ERROR" + err);
			res.status(400).json({message: "Error getting experience branch data: " + err});
		})
	.done();
}
