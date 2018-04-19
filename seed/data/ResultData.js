'use strict';

let express = require('express');
let app = express();

let results = [
	{
		result_identifier: "to_be",
		title: "To Be",
	   "text": {
	       "headline": "YOU ARE",
	       "text":     "Was meant to be!"
	   },
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["first_event", "second_event"],
		era_identifiers: ["first_era", "second_era"]
	},
	{
		result_identifier: "not_to_be",
		title: "Not To Be",
		"text": {
	       "headline": "YOU WERE NOT",
	       "text":     "Wasn't meant to be..."
	   },
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["first_event", "second_event"],
		era_identifiers: ["first_era", "second_era"]
	}
];

exports.presetData = results;