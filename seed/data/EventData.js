'use strict';

let express = require('express');
let app = express();

let events = [
	{
		name: "first_event",
		title: "First Event",
		textContent: "The first event that happened",
		year: "1966-03-05",
		type: "ImageCaption",
		url: "http://www.presidentsparents.com/uploads/3/4/4/0/3440693/2317705.jpg?198"
	},
	{
		name: "second_event",
		title: "Second Event",
		textContent: "The second event that happened",
		year: "1975-11-14",
		type: "ImageCaption",
		url: "http://www.presidentsparents.com/uploads/3/4/4/0/3440693/2317705.jpg?198"
	}
];

exports.presetData = events;