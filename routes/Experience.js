'use strict';

let express = require('express');
let app = express();
var Promise = require('bluebird');

var Experience = require('../models/ExperienceSchema.js');

exports.getExperiences = function(req, res) {

	Experience.find({}).exec()
		.then(function(result){
			res.status(200).json({experiences: result});
		})
		.catch(function(err){
			res.status(400).json({message: "Error getting experience: " + err});
		})
		.done();
}