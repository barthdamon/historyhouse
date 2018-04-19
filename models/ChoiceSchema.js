'use strict';

/*
Description: Choices are what users select at the end of branches, 
they determine which branch is played next...
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var choiceSchema = mongoose.Schema({
	choice_identifier: String,
	title: String,
	// the amount of time from end of branch until the choice appears
	time_to_present: Number,
	// time the option stays available after being presented
	available_timeframe: Number,
	lingers_until_chosen: Boolean,
	selected_branch_identifier: String,
	/* 
	pass in the previous choices 
	and if it effects the outcome of this choice
	it will lead to different path than default
	*/
	previous_choice_effecting_identifiers: Object
});

mongoose.model('Choice', choiceSchema);
var Choice = db.model('Choice');

module.exports = Choice;