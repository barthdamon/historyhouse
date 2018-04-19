'use strict';

/*
Description: Media options appear overlaid over the video and the video pauses
They are pdfs (images, charts, ect) but no choices are made while viewing the media option
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var mediaOptionSchema = mongoose.Schema({
	media_option_identifier: String,
	title: String,
	preview_image_url: String,
	// Right now can only really concieve of photos? Or will there be videos/audio files?
	media_url: String,
	media_type: String, // potential types: ["pdf","audio","video"]
	// the amount of time from the end of branch until the media option appears
	time_to_present: Number,
	// time the option stays available after being presented
	available_timeframe: Number,
	lingers: Boolean
});

mongoose.model('MediaOption', mediaOptionSchema);
var MediaOption = db.model('MediaOption');

module.exports = MediaOption;