'use strict';

let express = require('express');
let app = express();

let results = [
	{
		result_identifier: "to-be",
		title: "To Be",
		preview_description: "The choice was made to be",
		preview_image: "https://theintercept.com/wp-uploads/sites/1/2017/08/cuban-missile-crisis-north-korea-3-1502825868.jpg",
	   "text": {
	       "headline": "YOU ARE",
	       "text":     "Was meant to be!"
	   },
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["first-event", "second-event"],
		era_identifiers: ["first-era", "second-era"],
		b_is_reality: false
	},
	{
		result_identifier: "not-to-be",
		title: "Not To Be",
		preview_description: "The choice was made not to be",
		preview_image: "https://theintercept.com/wp-uploads/sites/1/2017/08/cuban-missile-crisis-north-korea-3-1502825868.jpg",
		"text": {
	       "headline": "YOU WERE NOT",
	       "text":     "Wasn't meant to be..."
	   },
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["first-event", "second-event"],
		era_identifiers: ["first-era", "second-era"],
		b_is_reality: true
	}
];

exports.presetData = results;