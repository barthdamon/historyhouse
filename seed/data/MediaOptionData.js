'use strict';

let express = require('express');
let app = express();

let mediaOptions = [
	{
		media_option_identifier: "icbm-missile-photos",
		title: "Photos",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/irbmPhotos.jpg",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 15,
		available_timeframe: 5
	},
	{
		media_option_identifier: "missile-target-range",
		title: "Range",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/missileRangeMap.jpg",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 48,
		available_timeframe: 5
	},
	{
		media_option_identifier: "letter-to-khruschev",
		title: "Letter",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/kInformingKhru.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 114,
		available_timeframe: 4
	},
	{
		media_option_identifier: "kru-threat-response",
		title: "Telegram",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/kruThreatResponse.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 31,
		available_timeframe: 5
	},
	{
		media_option_identifier: "the-football",
		title: "The Football",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/footballPhoto.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 179,
		available_timeframe: 5
	},
	{
		media_option_identifier: "kru-first-response",
		title: "Khrushchev Letter",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/firstLetterImage.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 50,
		available_timeframe: 5
	},
	{
		media_option_identifier: "kru-second-response",
		title: "Kremlin Telegram",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/secondLetterImage.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 136,
		available_timeframe: 5
	},
	{
		media_option_identifier: "kru-real-first-response",
		title: "Khrushchev Telegram",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/kru-real-first-response.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 15,
		available_timeframe: 5
	},
	{
		media_option_identifier: "map-approaching-ships",
		title: "Blockade Map",
		preview_image_url: "https://blog.addthiscdn.com/wp-content/uploads/2015/11/code.png",
		media_url: "https://s3-us-west-1.amazonaws.com/historyhouse/mediaDisplays/ships-map.png",
		background_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/background/backgroundSound.mp3",
		media_type: "pdf",
		time_to_present: 105,
		available_timeframe: 5
	}
];

exports.presetData = mediaOptions;