'use strict';

let express = require('express');
let app = express();

let choices = [
	{
		choice_identifier: "choice-one",
		title: "Choice One",
		selected_branch_identifier: "branch-two",
		time_to_present: 10,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-two",
		title: "Choice Two",
		selected_branch_identifier: "branch-three",
		time_to_present: 5,
		available_timeframe: 3,
	},
	{
		choice_identifier: "choice-three",
		title: "Choice Three",
		selected_branch_identifier: "branch-two",
		time_to_present: 5,
		available_timeframe: 5,
	},
];

exports.presetData = choices;