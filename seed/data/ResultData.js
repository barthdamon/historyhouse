'use strict';

let express = require('express');
let app = express();

let results = [
	{
		result_identifier: "status-quo",
		title: "Status Quo",
		preview_description: "The world as it is today...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/jfkWaving.jpg",
	   "text": {
	       "headline": "Status Quo",
	       "text":     "The world as it is today..."
	   },
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["first-event", "second-event"],
		era_identifiers: ["first-era", "second-era"],
		b_is_reality: true
	},
	{
		result_identifier: "allout-strike",
		title: "Conquerors",
		preview_description: "Using force to get results...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/USFlagIsland.png",
		"text": {
	       "headline": "Conquerors",
	       "text":     "use force to get results..."
	   },
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["first-event", "second-event"],
		era_identifiers: ["first-era", "second-era"],
		b_is_reality: false
	}
];

exports.presetData = results;