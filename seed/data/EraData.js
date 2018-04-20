'use strict';

let express = require('express');
let app = express();

let eras = [
	{
		era_identifier: "first-era",
		title: "First Era",
	   start_date: {
	      year:         "1970"
	   },
	   end_date: {
	      year:         "1975"
	   },
	   text: {
	      headline: "Era Test 1970-1975"
	   }
	},
	{
		era_identifier: "second-era",
		title: "Second Era",
	   start_date: {
	      year:         "1990"
	   },
	   end_date: {
	      year:         "1995"
	   },
	   text: {
	      headline: "Era Test 1900-1995"
	   }
	},
];

exports.presetData = eras;