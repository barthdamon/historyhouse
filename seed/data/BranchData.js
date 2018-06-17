'use strict';

let express = require('express');
let app = express();

let branches = [
	{
		branch_identifier: "branch-one",
		title: "Missiles Found",
		preview_description: "The Joint Chiefs explain why the United States has to act.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/cabinet.jpg",
		branch_length: 2,
		experience_identifier: "cuban-missile-crises",
		description: "First test branch",
		video_url: "https://player.vimeo.com/video/274913681?background=1&muted=0&loop=0",
		media_option_identifiers: ["icbm-missile-photos","missile-target-range"],
		choice_identifiers: ["choice-one", "choice-two"],
		default_choice_identifier: "choice-one"
	},
	{
		branch_identifier: "branch-two",
		title: "Blockade",
		preview_description: "A blockade is the best way to escalate while staying firm on Cuba.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/blockade.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "blockade",
		video_url: "https://player.vimeo.com/video/274789981?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "status-quo"
	},
	{
		branch_identifier: "branch-three",
		title: "Strike!",
		preview_description: "The United States will not tolerate offensive missiles on Cuban soil.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/strike.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "strikes",
		video_url: "https://player.vimeo.com/video/274789116?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "allout-strike"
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

