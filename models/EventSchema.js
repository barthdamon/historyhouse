'use strict';

/*
Description: Events are what are displayed by the timeline after the video is finished
Types include: video, image, headline, ect...
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var eventSchema = mongoose.Schema({
	name: String,
	title: String,
	textContent: String,
	year: String,
	type: String,
	url: String
});

mongoose.model('Event', eventSchema);
var Event = db.model('Event');

module.exports = Event;
