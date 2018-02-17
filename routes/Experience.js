'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');
var Record = require('../models/RecordSchema.js');
var Result = require('../models/ResultSchema.js');
var Event = require('../models/EventSchema.js');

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
	let experience = req.body.experience;
	let decisionHistory = req.body.decisionHistory;
	console.log(JSON.stringify(req.body));

	console.log("Experience: " + experience);
	console.log("DecisionHistory: " + decisionHistory);

 	var experienceResult = {};

	Result.findOne({ decisionHistory: { $all: decisionHistory }, experienceName: experience }).exec()
		.then((result) => {
//			console.log("RESULT: " + result);
			if (!result)
			{
				throw new Error('No result found');
			}
			experienceResult.result = result;
			return Event.find({ name: { $in: result.eventNames } }).exec()
		})
		.then((events) => {
//			console.log("EVENTS: " + events);
			experienceResult.events = events;

			var newRecord = new Record({
				experience: experience,
				result: experienceResult.result.name,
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

