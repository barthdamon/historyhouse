'use strict';

let express = require('express');
let app = express();

let results = [
	{
		result_identifier: "to-be",
		title: "To Be",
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