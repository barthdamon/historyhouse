'use strict';

let express = require('express');
let app = express();

let eras = [
	{
		era_identifier: "vietnam-war",
		title: "Vietnam War ",
	   start_date: {
	      year:         "1955"
	   },
	   end_date: {
	      year:         "1975"
	   },
	   text: {
	      headline: "Vietnam War"
	   }
	},
	{
		era_identifier: "iran-hostage-crises",
		title: "Iran Hostage Crises",
	   start_date: {
	      year:         "1979"
	   },
	   end_date: {
	      year:         "1981"
	   },
	   text: {
	      headline: "Iran Hostage Crises"
	   }
	},
	{
		era_identifier: "gulf-war",
		title: "Gulf War",
	   start_date: {
	      year:         "1990"
	   },
	   end_date: {
	      year:         "1991"
	   },
	   text: {
	      headline: "Gulf War"
	   }
	},
	{
		era_identifier: "iraq-war",
		title: "Iraq War",
	   start_date: {
	      year:         "2003"
	   },
	   end_date: {
	      year:         "2011"
	   },
	   text: {
	      headline: "Iraq War"
	   }
	},
	{
		era_identifier: "syria-war",
		title: "Syrian Civil War",
	   start_date: {
	      year:         "2011"
	   },
	   end_date: {
	      year:         "2019"
	   },
	   text: {
	      headline: "Syrian Civil War"
	   }
	},
];

exports.presetData = eras;