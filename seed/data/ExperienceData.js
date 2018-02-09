'use strict';

let express = require('express');
let app = express();

let experiences = [
	{
		name: "cuban_missile_crises",
		title: "Cuban Missile Crises",
		description: "What would you have done in JFK's shoes?",
		previewImage: "https://theintercept.com/wp-uploads/sites/1/2017/08/cuban-missile-crisis-north-korea-3-1502825868.jpg",
		videoSrc: "http://dev.eko.studio/?devhost=0.0.0.0%3A8000"
	}
];

exports.presetData = experiences;