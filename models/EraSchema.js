'use strict';

/*
Description: Eras are sections within the timeline that are color coded!
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var eraSchema = mongoose.Schema({
	era_identifier: String,
	title: String,
	start_date: Object,
	end_date: Object,
	text: Object
});

mongoose.model('Era', eraSchema);
var Era = db.model('Era');

module.exports = Era;
