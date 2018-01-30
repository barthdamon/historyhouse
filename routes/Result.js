'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Result = require('../models/ResultSchema.js');
var Event = require('../models/EventSchema.js');

exports.getResult = function(req, res) {

	let resultKey = req.params.resultkey;

	Result.find({ _id: resultKey}).exec()
		.then(function(result){
			req.result = result;
			return Event.find({_id: {$in:result.events}}).exec()
		})
		.then(function(events){
			req.events = events;
			res.status(200).json({requests: req.requests});
		})
		.catch(function(err){
			res.status(400).json({message: "Error getting result: " + err});
		})
		.done();
	});
}