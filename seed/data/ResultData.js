'use strict';

let express = require('express');
let app = express();

let results = [
	{
		name: "to_be",
		title: "To Be",
		experienceName: "cuban_missile_crises",
		decisionHistory: ["node_beginning_4d49b0", "node_to_be_d491e7"],
		eventNames: ["first_event", "second_event"]
	},
	{
		name: "not_to_be",
		title: "Not To Be",
		experienceName: "cuban_missile_crises",
		decisionHistory: ["node_beginning_4d49b0", "node_not_to_be_c05d32"],
		eventNames: ["first_event", "second_event"]
	}
];

exports.presetData = results;