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
		event_identifiers: ["us-blockades","kru-withdraws", "i-have-a-dream", "jfk-assasinated", "civil-rights-act", "khruschev-retires", "vietnam-escalates", "cuban-communist-party", "detroit-race-riots", "che-guerva-dies", "rfk-presidency-announcement", "mlk-dies", "rfk-dies", "moon-landing", "kent-state-shootings", "amb-treaty", "watergate", "nixon-resigns", "ussr-afghanistan", "usa-boycott", "ussr-boycott", "gorbachev-elected", "reykjavik-summit", "perestroika-glasnost", "iran-contra", "tienamen-square", "berlin-wall-falls", "ussr-ends", "cuba-usd-legalization", "pope-visits-cuba", "9-11", "berlin-wall-falls", "hurricane-katrina", "fidel-resigns", "obama-elected", "iran-deal", "trump-elected", "raul-steps-down", "end-iran-deal", "us-leaves-un-human-rights"],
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
		event_identifiers: ["cq-airstrikes", "cq-florida-airfields", "cq-cuba-invaded", "cq-us-takes-havanna", "cq-guantanamo-assaulted", "cq-castro-killed", "cq-rfk-mayor", "cq-cuban-reforms", "cq-cuba-congress-state", "cq-jfkvietnam-assurances", "cq-rfk-kidnapped", "cq-rfk-murdered", "cq-vietnam-escalates", "cq-berlin-buildup", "cq-lemay-president", "cq-angola-bombings", "cq-un-reparations", "cq-ussr-westberlin", "cq-ussr-nuked", "cq-ussr-retaliates", "cq-ussr-surrenders", "cq-aom-established", "cq-firestorm-revolts", "cq-iscom-attack", "cq-lemay-reelection", "cq-starwars-arrest", "cq-returnto-cuba", "cq-world-union-formed", "cq-scorched-earth", "cq-rights-votedown", "cq-mlkarrested", "cq-peoplesmovement", "cq-chemical-attacks", "cq-virus-devastation", "cq-lemay-trial", "cq-che-emerges", "cq-basic-rights", "cq-hurricane-samantha", "cq-environmental-protection", "cq-oil-sub", "cq-africa-worldunion", "cq-che-passes", "cq-na-resettlement"],
		era_identifiers: ["cq-vietnam-war", "cq-cuban-war", "cq-berlin-escalation", "cq-aom-invasion", "cq-iscom", "cq-firestorm-revolts", "cq-rights-riots", "cq-chicxulub-desolation"],
		b_is_reality: false
	},
	{
		result_identifier: "higher-ground",
		title: "Higher Ground",
		preview_description: "Kill them with kindness...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/USFlagIsland.png",
		"text": {
	       "headline": "Higher Ground",
	       "text":     "kill them with kindness..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/time_audio.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["cq-airstrikes", "cq-florida-airfields", "cq-cuba-invaded", "cq-us-takes-havanna", "cq-guantanamo-assaulted", "cq-castro-killed", "cq-rfk-mayor", "cq-cuban-reforms", "cq-cuba-congress-state", "cq-jfkvietnam-assurances", "cq-rfk-kidnapped", "cq-rfk-murdered", "cq-vietnam-escalates", "cq-berlin-buildup", "cq-lemay-president", "cq-angola-bombings", "cq-un-reparations", "cq-ussr-westberlin", "cq-ussr-nuked", "cq-ussr-retaliates", "cq-ussr-surrenders", "cq-aom-established", "cq-firestorm-revolts", "cq-iscom-attack", "cq-lemay-reelection", "cq-starwars-arrest", "cq-returnto-cuba", "cq-world-union-formed", "cq-scorched-earth", "cq-rights-votedown", "cq-mlkarrested", "cq-peoplesmovement", "cq-chemical-attacks", "cq-virus-devastation", "cq-lemay-trial", "cq-che-emerges", "cq-basic-rights", "cq-hurricane-samantha", "cq-environmental-protection", "cq-oil-sub", "cq-africa-worldunion", "cq-che-passes", "cq-na-resettlement"],
		era_identifiers: ["cq-vietnam-war", "cq-cuban-war", "cq-berlin-escalation", "cq-aom-invasion", "cq-iscom", "cq-firestorm-revolts", "cq-rights-riots", "cq-chicxulub-desolation"],
		b_is_reality: false
	},
	{
		result_identifier: "apocalypse",
		title: "Apocalypse",
		preview_description: "Kill them with kindness...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/USFlagIsland.png",
		"text": {
	       "headline": "Higher Ground",
	       "text":     "kill them with kindness..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/time_audio.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["cq-airstrikes", "cq-florida-airfields", "cq-cuba-invaded", "cq-us-takes-havanna", "cq-guantanamo-assaulted", "cq-castro-killed", "cq-rfk-mayor", "cq-cuban-reforms", "cq-cuba-congress-state", "cq-jfkvietnam-assurances", "cq-rfk-kidnapped", "cq-rfk-murdered", "cq-vietnam-escalates", "cq-berlin-buildup", "cq-lemay-president", "cq-angola-bombings", "cq-un-reparations", "cq-ussr-westberlin", "cq-ussr-nuked", "cq-ussr-retaliates", "cq-ussr-surrenders", "cq-aom-established", "cq-firestorm-revolts", "cq-iscom-attack", "cq-lemay-reelection", "cq-starwars-arrest", "cq-returnto-cuba", "cq-world-union-formed", "cq-scorched-earth", "cq-rights-votedown", "cq-mlkarrested", "cq-peoplesmovement", "cq-chemical-attacks", "cq-virus-devastation", "cq-lemay-trial", "cq-che-emerges", "cq-basic-rights", "cq-hurricane-samantha", "cq-environmental-protection", "cq-oil-sub", "cq-africa-worldunion", "cq-che-passes", "cq-na-resettlement"],
		era_identifiers: ["cq-vietnam-war", "cq-cuban-war", "cq-berlin-escalation", "cq-aom-invasion", "cq-iscom", "cq-firestorm-revolts", "cq-rights-riots", "cq-chicxulub-desolation"],
		b_is_reality: false
	},
];

exports.presetData = results;