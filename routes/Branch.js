'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');
var Branch = require('../models/BranchSchema.js');
var Choice = require('../models/ChoiceSchema.js');
var MediaOption = require('../models/MediaOptionSchema.js');

exports.getBranchesForExperience = function(req, res) {
	let experienceIdentifier = req.params.experienceId;
	// // Just query redux for branches/choices with given identifiers. 
	// // Probably want to index them by key when sending them down here so we don't need to loop through...
	var experienceData = {};
	var selectedExperience = {};
	var choiceIdentifiers = [];
	var mediaOptionIdentifiers = [];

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
			res.status(200).json({experienceData: experienceData, experience: selectedExperience});
		})
		.catch(err => {
			console.log("ERROR" + err);
			res.status(400).json({message: "Error getting experience branch data: " + err});
		})
	.done();
}
