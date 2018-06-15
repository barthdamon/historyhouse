'use strict';

let express = require('express');
let app = express();

let choices = [
	{
		choice_identifier: "choice-one",
		title: "Blockade",
		selected_branch_identifier: "branch-two",
		time_to_present: 286,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-two",
		title: "Strike",
		selected_branch_identifier: "branch-three",
		time_to_present: 286,
		available_timeframe: -1,
	},
];

exports.presetData = choices;

//		time_to_present: 286,