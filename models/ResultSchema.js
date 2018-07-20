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
	result_identifier: String,
	title: String,
	text: Object,
	experience_identifier: String,
	background_music_url: String,
	event_identifiers: [String],
	era_identifiers: [String],
	b_is_reality: Boolean,
	video_narration_url: String
});

mongoose.model('Result', resultSchema);
var Result = db.model('Result');

module.exports = Result;
