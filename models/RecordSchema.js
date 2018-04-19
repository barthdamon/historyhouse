'use strict';

/*
Description: Records are for recording the results people get for experiences
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var recordSchema = mongoose.Schema({
	experience_identifier: String,
	last_branch_identifier: String,
	result_identifier: String,
	timestamp: Number
});

mongoose.model('Record', recordSchema);
var Record = db.model('Record');

module.exports = Record;
