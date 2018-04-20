'use strict';

let express = require('express');
let app = express();

let choices = [
	{
		choice_identifier: "choice-one",
		title: "Choice One",
		selected_branch_identifier: "branch-two",
		time_to_present: 15,
		available_timeframe: 10,
		lingers_until_chosen: false,
	},
	{
		choice_identifier: "choice-two",
		title: "Choice Two",
		selected_branch_identifier: "branch-three",
		time_to_present: 5,
		available_timeframe: -1,
		lingers_until_chosen: true,
	},
	{
		choice_identifier: "choice-three",
		title: "Choice Three",
		selected_branch_identifier: "branch-two",
		time_to_present: 5,
		available_timeframe: -1,
		lingers_until_chosen: true,
	},
];

exports.presetData = choices;