'use strict';

let express = require('express');
let app = express();

let mediaOptions = [
	{
		media_option_identifier: "test_media_option_1",
		title: "Test Media One",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "http://www.orimi.com/pdf-test.pdf",
		media_type: "pdf",
		time_to_present: 20,
		available_timeframe: 10,
		lingers: false
	},
	{
		media_option_identifier: "test_media_option_2",
		title: "Test Media Two",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "http://www.orimi.com/pdf-test.pdf",
		media_type: "pdf",
		time_to_present: 5,
		available_timeframe: -1,
		lingers: true
	},
];

exports.presetData = mediaOptions;