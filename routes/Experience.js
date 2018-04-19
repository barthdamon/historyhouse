'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');
var Record = require('../models/RecordSchema.js');
var Result = require('../models/ResultSchema.js');
var Event = require('../models/EventSchema.js');
var Era = require('../models/EraSchema.js');

exports.getExperiences = function(req, res) {
	Experience.find({}).exec()
		.then((experiences) => {
			res.status(200).json({experiences: experiences});
		})
		.catch((err) => {
			res.status(400).json({message: "Error getting experience: " + err});
		})
		.done();
}

exports.experienceFinished = function(req, res) {

	let currentTime = Date.now();
	let experienceIdentifier = req.body.experience.experience_identifier;
	let branchResultIdentifier = req.body.branch.branch_result_identifier
	let branchIdentifier = req.body.branch.branch_identifier;

	console.log(JSON.stringify(req.body));

	console.log("Last Branch: " + lastBranch);

 	var experienceResult = {};

	Result.findOne({ result_identifier: branchResultIdentifier}).exec()
		.then((result) => {
//			console.log("RESULT: " + result);
			if (!result)
			{
				throw new Error('No result found');
			}
			experienceResult.title = result;
			return Event.find({ event_identifier: { $in: result.event_identifiers } }).exec()
		})
		.then((events) => {
			console.log("EVENTS: " + events);
			experienceResult.events = events;
			return Era.find({ era_identifier: {$in: experienceResult.title.era_identifiers } }).exec()
		})
		.then((eras) => {
			console.log("ERAS: " + eras);
			experienceResult.eras = eras;
			
			var newRecord = new Record({
				experience_identifier: experienceIdentifier,
				last_branch_identifier: branchIdentifier,
				result_identifier: branchResultIdentifier,
				timestamp: currentTime
			});

			return newRecord.save()
		})
		.then((record) => {
//			console.log("CREATED RECORD: " + record);
			res.status(200).json({result: experienceResult});
		})
		.catch((err) => {
			console.log("ERROR" + err);
			res.status(400).json({message: "Error getting experience: " + err});
		})
	.done();
}

