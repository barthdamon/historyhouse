'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Result = require('../models/ResultSchema.js');
var Event = require('../models/EventSchema.js');

exports.getResultRoute = function(req, res) {

	let resultKey = req.params.resultkey;

	getResult(resultKey)
		.then((resultData) =>{
			res.status(200).json({resultData: resultData});
		})
		.catch((err) => {
			res.status(400).json({message: "Error getting result: " + err});
		})
		.done();
}

exports.getResult = function(decisionHistory) {
	return new Promise(function(resolve, reject) {
		//var resultData = {};

		Result.find({ decisionHistory: decisionHistory}).exec()
			.then((result) => {
				if (result == null)
				{
					console.log("No result found, throwing error");
					reject(new Error("No result found for decision history"));
				}
				resultData.result = result;
				console.log("searching events" + result);
				return Event.find({_id: {$in:result.events}}).exec()
			})
			.then((events) => {
				console.log("Events found" + events);
				resultData.events = events;
				resolve(events);
			})
			.catch((err) => {
				reject(err);
			})
		.done();
	});
}