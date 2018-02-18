'use strict';

/*
Description: Results are queried by the viewer's decision history.
They are a compilation of events that are displayed on the timeline.
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var resultSchema = mongoose.Schema({
	name: String,
	text: Object,
	experienceName: String,
	decisionHistory: [String],
	eventNames: [String],
	eraNames: [String]
});

mongoose.model('Result', resultSchema);
var Result = db.model('Result');

module.exports = Result;
