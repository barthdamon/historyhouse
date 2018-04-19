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
	event_identifier: String,
	title: String,
	media: Object,
	start_date: Object,
	text: Object
});

mongoose.model('Event', eventSchema);
var Event = db.model('Event');

module.exports = Event;
