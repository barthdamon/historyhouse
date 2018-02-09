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

 	var experienceResult;

	Result.find({ decisionHistory: decisionHistory, experienceName: experience }).exec()
		.then((result) => {
			if (!result.events)
			{
				throw new Error('No result found');
			}
			experienceResult.result = result;
			Event.find({name: {$in:result.eventNames}}).exec()
		})
		.then((events) => {
			experienceResult.events = events;

			var newRecord = new Record({
				experience: experience,
				result: result._id,
				timestamp: currentTime
			});

			return newRecord.save().exec()
		})
		.then((record) => {
			res.status(200).json({result: experienceResult});
		})
		.catch((err) => {
			res.status(400).json({message: "Error getting experience: " + err});
		})
	.done();
}

