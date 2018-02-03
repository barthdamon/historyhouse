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

exports.getResult = function(resultKey) {

	return new Promise(function(resolve, reject) {
		var resultData;

		Result.find({ _id: resultKey}).exec()
			.then((result) => {
				resultData.result = result;
				return Event.find({_id: {$in:result.events}}).exec()
			})
			.then((events) => {
				resultData.events = events;
				resolve(resultData)
			})
			.catch((err) => {
				reject();
			})
		.done();
	});
}