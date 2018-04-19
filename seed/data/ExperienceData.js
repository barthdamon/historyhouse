'use strict';

let express = require('express');
let app = express();

let experiences = [
	{
		experience_identifier: "cuban_missile_crises",
		title: "Cuban Missile Crises",
		description: "What would you have done in JFK's shoes?",
		preview_image: "https://theintercept.com/wp-uploads/sites/1/2017/08/cuban-missile-crisis-north-korea-3-1502825868.jpg",
		starting_branch_identifier: "branch_one"
	}
];

exports.presetData = experiences;

