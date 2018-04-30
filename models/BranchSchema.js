'use strict';

/*
Description: Branches contain a video path and choice references?
Too much info all at once? - probably not
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var branchSchema = mongoose.Schema({
	branch_identifier: String,
	title: String,
	branch_length: Number,
	experience_identifier: String,
	description: String,
	video_url: String,
	media_option_identifiers: [String],
	choice_identifiers: [String],
	// If default choice is valid will be selected if user takes too long to choose
	default_choice_identifier: String,
	default_choice_timeout: Number,
	// what loops after the branch is over and waiting for choices...
	lingering_video_loop_url: String,
	// only valid if this is the last branch in a path...
	branch_result_identifier: String
});

// Should media options have choice identifiers as well? 
// That way you have to look at the documents before proceeding?
// OR
// media options are just media options for you to look at. No choices made there.

// Ideally structure choices? 
// Or just have them be an array with each choice referring to a branch.

mongoose.model('Branch', branchSchema);
var Branch = db.model('Branch');

module.exports = Branch;