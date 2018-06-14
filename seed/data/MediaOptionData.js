'use strict';

let express = require('express');
let app = express();

let mediaOptions = [
	{
		media_option_identifier: "icbm-missile-photos",
		title: "Photos",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/irbmPhotos.jpg",
		background_url: "https://vimeo.com/166240148?background=1",
		media_type: "pdf",
		time_to_present: 22,
		available_timeframe: 5
	},
	{
		media_option_identifier: "missile-target-range",
		title: "Range",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/missileRangeMap.jpg",
		background_url: "https://vimeo.com/166240148?background=1",
		media_type: "pdf",
		time_to_present: 60,
		available_timeframe: 5
	}
];

exports.presetData = mediaOptions;