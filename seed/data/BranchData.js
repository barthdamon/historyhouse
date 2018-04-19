'use strict';

let express = require('express');
let app = express();

let branches = [
	{
		branch_identifier: "branch_one",
		title: "Branch One",
		experience_identifier: "cuban_missile_crises",
		description: "First test branch",
		video_url: "url",
		media_option_identifiers: ["test_media_option_1"],
		choice_identifiers: ["choice_one", "choice_two", "choice_three"],
		default_choice_identifier: "choice_two",
		lingering_video_loop_url: "url",
		default_choice_timeout: 20
	},
	{
		branch_identifier: "branch_two",
		title: "Branch Two",
		experience_identifier: "cuban_missile_crises",
		description: "Second test branch",
		video_url: "url",
		media_option_identifiers: ["test_media_option_2"],
		choice_identifiers: [],
		branch_result_identifier: "to_be"
	},
	{
		branch_identifier: "branch_three",
		title: "Branch Three",
		experience_identifier: "cuban_missile_crises",
		description: "Third test branch",
		video_url: "url",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "not_to_be"
	},
];

exports.presetData = branches;

	// title: String,
	// experience_identifier: String,
	// branch_identifier: String,
	// description: String,
	// video_url: String,
	// media_option_identifiers: [String],
	// choice_identifiers: [String],
	// // If default choice is valid will be selected if user takes too long to choose
	// default_choice_identifier: String,
	// default_choice_timeout: Number,
	// // what loops after the branch is over and waiting for choices...
	// lingering_video_loop_url: String,
	// // only valid if this is the last branch in a path...
	// branch_result_identifier: String

