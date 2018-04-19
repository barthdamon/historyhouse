'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');
var Branch = require('../models/BranchSchema.js');
var Choice = require('../models/ChoiceSchema.js');
var MediaOption = require('../models/MediaOptionSchema.js');

exports.getBranchesForExperience = function(req, res) {
	let experienceIdentifier = req.experience.experience_identifier;
	// Just query redux for branches/choices with given identifiers. 
	// Probably want to index them by key when sending them down here so we don't need to loop through...
	var responseData = {};
	var choiceIdentifiers = [];
	var mediaOptionIdentifiers = [];
	
	Branch.find({ experience_identifier: experienceIdentifier }).exec()
		.then(branches) => {
			responseData.branches = {};
			branches.forEach(branch => {
				choiceIdentifers.push.apply(branch.choice_identifiers);
				mediaOptionIdentifiers.push.apply(branch.media_option_identifiers);
				responseData.branches[branch.branch_identifier] = branch;
			});
			return Choice.find({choice_identifier : { $in: choiceIdentifiers } }).exec()
		})
		.then(choices) => {
			responseData.choices = {};
			choices.forEach(choice => {
				responseData.choices[choice.choice_identifier] = choice;
			});
			return MediaOption.find({media_option_identifier: { $in: mediaOptionIdentifiers }}).exec()
		})
		.then(mediaOptions) => {
			responseData.mediaOptions = {};
			mediaOptions.forEach(option) => {
				responseData.mediaOptions[option.media_option_identifier] = option;
			});
			res.status(200).json({experienceBranchData: responseData});
		})
		.catch((err) => {
			console.log("ERROR" + err);
			res.status(400).json({message: "Error getting experience branch data: " + err});
		})
	.done();
}
