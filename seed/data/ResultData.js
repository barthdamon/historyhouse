'use strict';

let express = require('express');
let app = express();

let results = [
	{
		result_identifier: "status-quo",
		title: "Status Quo",
		preview_description: "The world as it is today...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/jfkWaving.jpg",
	   "text": {
	       "headline": "Status Quo",
	       "text":     "The world as it is today..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/buffalo.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["us-blockades","kru-withdraws", "i-have-a-dream", "jfk-assasinated", "civil-rights-act", "khruschev-retires", "vietnam-escalates", "cuban-communist-party", "detroit-race-riots", "che-guerva-dies", "rfk-presidency-announcement", "mlk-dies", "rfk-dies", "moon-landing", "kent-state-shootings", "amb-treaty", "watergate", "nixon-resigns", "ussr-afghanistan", "usa-boycott", "ussr-boycott", "gorbachev-elected", "reykjavik-summit", "perestroika-glasnost", "iran-contra", "tienamen-square", "berlin-wall-falls", "ussr-ends", "cuba-usd-legalization", "pope-visits-cuba", "9-11", "berlin-wall-falls", "hurricane-katrina", "fidel-resigns", "obama-elected", "iran-deal", "trump-elected", "raul-steps-down", "end-iran-deal"],
		era_identifiers: ["vietnam-war", "iran-hostage-crises", "gulf-war", "iraq-war", "syria-war"],
		b_is_reality: true
	},
	{
		result_identifier: "allout-strike",
		title: "Conquerors",
		preview_description: "Using force to get results...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/USFlagIsland.png",
		"text": {
	       "headline": "Conquerors",
	       "text":     "use force to get results..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/time_audio.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["cq-one"],
		era_identifiers: ["cq-vietnam-war", "cq-cuban-invasion","cq-berlin-escalation","cq-unpec-reorganization","cq-second-civil-war","cq-american-desolation"],
		b_is_reality: false
	}
];

exports.presetData = results;