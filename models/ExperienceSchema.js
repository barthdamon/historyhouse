'use strict';

/*
Description: Experiences are the various video experiences that exist
*/

let express = require('express');
let app = express();

var mongoose = require('mongoose');
mongoose.Promise = require('bluebird');
var db = require('./../config/db.js');

var experienceSchema = mongoose.Schema({
	name: String,
	title: String,
	description: String,
	previewImage: String,
	videoSrc: String
});

mongoose.model('Experience', experienceSchema);
var Experience = db.model('Experience');

module.exports = Experience;
