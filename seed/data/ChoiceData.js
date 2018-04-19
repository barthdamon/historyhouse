'use strict';

let express = require('express');
let app = express();

let choices = [
	{
		choice_identifier: "choice_one",
		title: "Choice One",
		selected_branch_identifier: "branch_two",
		time_to_present: 15,
		available_timeframe: 10,
		lingers_until_chosen: false,
	},
	{
		choice_identifier: "choice_two",
		title: "Choice Two",
		selected_branch_identifier: "branch_three",
		time_to_present: 5,
		available_timeframe: -1,
		lingers_until_chosen: true,
	},
	{
		choice_identifier: "choice_three",
		title: "Choice Three",
		selected_branch_identifier: "branch_two",
		time_to_present: 5,
		available_timeframe: -1,
		lingers_until_chosen: true,
	},
];

exports.presetData = choices;