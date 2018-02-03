'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');
var Record = require('../models/RecordSchema.js');
var Result = require('../models/ResultSchema.js');

exports.getExperiences = function(req, res) {

	Experience.find({}).exec()
		.then((result) => {
			res.status(200).json({experiences: result});
		})
		.catch((err) => {
			res.status(400).json({message: "Error getting experience: " + err});
		})
		.done();
}

exports.experienceFinished = function(req) {
	// Get the results then emit to the socket...
	return new Promise((resolve, reject) => {
		let currentTime = Date.now();
		let result = req.body.result;
		let experience = req.body.experience;

		var newRecord = new Record({
			experience: experience,
			result: result,
			timestamp: currentTime
		});

		newRecord.save()
			.then((result) => {
				console.log("Record Created");
				Result.getResult(req.params.resultKey)
			})
			.then(resultData => {
				resolve(result);
			})
			.catch((err) => {
				reject(err);
			})
		.done();
	});
}