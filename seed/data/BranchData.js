'use strict';

let express = require('express');
let app = express();

let branches = [
	{
		branch_identifier: "branch-one",
		title: "Branch One",
		branch_length: 2,
		experience_identifier: "cuban-missile-crises",
		description: "First test branch",
		video_url: "https://vimeo.com/191444383?background=1",
		media_option_identifiers: ["test-media-option-1","test-media-option-2"],
		choice_identifiers: ["choice-one", "choice-two", "choice-three"],
		default_choice_identifier: "choice-two",
		lingering_video_loop_url: "url",
		default_choice_timeout: 20
	},
	{
		branch_identifier: "branch-two",
		title: "Branch Two",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "Second test branch",
		video_url: "https://vimeo.com/191444383?background=1",
		media_option_identifiers: ["test-media-option-2"],
		choice_identifiers: [],
		branch_result_identifier: "to-be"
	},
	{
		branch_identifier: "branch-three",
		title: "Branch Three",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "Third test branch",
		video_url: "https://vimeo.com/191444383?background=1",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "not-to-be"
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

