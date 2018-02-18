'use strict';

let express = require('express');
let app = express();

var Promise = require('bluebird');
var chalk = require('chalk');

//Schemas
var Experience = require('../models/ExperienceSchema.js');
var Result = require('../models/ResultSchema.js');
var Event = require('../models/EventSchema.js');
var Era = require('../models/EraSchema.js');

//Preset Data
var ExperienceData = require('./data/ExperienceData.js');
var ResultData = require('./data/ResultData.js');
var EventData = require('./data/EventData.js');
var EraData = require('./data/EraData.js');

console.log(chalk.magenta('...Running seed database process...'));
console.log();

function RelayPresetDataComplete(inData, inName, inResult) {
	console.log(inResult);
	console.log();
	console.log(chalk.green('Preset Data Upload Complete for: ' + inName + '....'));
	console.log();
}

// First clear all collections
Experience.remove().exec()
	.then(result => {
		return Result.remove().exec()
	})
	.then(result => {
		return Event.remove().exec()
	})
	.then(result => {
		return Era.remove().exec()
	})
	.then(result => {
		// Now add back new collections
		return Experience.collection.insert(ExperienceData.presetData)
	})
	.then(result => {
		RelayPresetDataComplete(ExperienceData.presetData, "Experiences", result);
		return Result.collection.insert(ResultData.presetData)
	})
	.then(result => {
		RelayPresetDataComplete(ResultData.presetData, "Results", result);
		return Event.collection.insert(EventData.presetData)
	})
	.then(result => {
		RelayPresetDataComplete(EventData.presetData, "Events", result);
		return Era.collection.insert(EraData.presetData)
	})
	.then(result => {
		RelayPresetDataComplete(EraData.presetData, "Eras", result);
		console.log(chalk.green("SEED SUCCESS: Database Seed Successful!"));
		console.log();
		process.exit();
	})
	.catch(function(err){
		console.log(chalk.red("SEED FAILURE: Database Seed Unsuccessful: " + err));
		process.exit();
	})
.done();
