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
		event_identifiers: ["us-blockades","kru-withdraws", "i-have-a-dream", "jfk-assasinated", "civil-rights-act", "khruschev-retires", "vietnam-escalates", "cuban-communist-party", "detroit-race-riots", "che-guerva-dies", "rfk-presidency-announcement", "mlk-dies", "rfk-dies", "moon-landing", "kent-state-shootings", "amb-treaty", "watergate", "nixon-resigns", "ussr-afghanistan", "usa-boycott", "ussr-boycott", "gorbachev-elected", "reykjavik-summit", "perestroika-glasnost", "iran-contra", "tienamen-square", "berlin-wall-falls", "ussr-ends", "cuba-usd-legalization", "pope-visits-cuba", "9-11", "berlin-wall-falls", "hurricane-katrina", "fidel-resigns", "obama-elected", "iran-deal", "trump-elected", "raul-steps-down", "end-iran-deal", "us-leaves-un-human-rights","trump-twitter-threat"],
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
		b_is_reality: false,
		video_narration_url: "https://player.vimeo.com/video/276933678"
	},
	{
		result_identifier: "higher-ground",
		title: "Higher Ground",
		preview_description: "Kill them with kindness...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/higherGround.jpg",
		"text": {
	       "headline": "Higher Ground",
	       "text":     "kill them with kindness..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/Hymn+to+the+Fallen+by+John+Williams.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["jfk-kgb-assasination", "kru-claims-disappointment", "russia-leads", "african-socialist-revolutions", "citizens-united-fails", "fairness-doctrine-reinstated", "trilateral-commission-exposed",  "trilaterial-redistribution", "second-african-socialist-revoultions", "middle-class-rises", "resource-scarcity", "big-hurricane", "dust-storms", "consumption-treaty", "escaping-earth"],
		era_identifiers: ["african-revolutions", "trilateral-redistribution", "second-african-revolutions", "resource-scarcity"],
		b_is_reality: false
	},
	{
		result_identifier: "apocalypse",
		title: "Apocalypse",
		preview_description: "The end of all things...?",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/washingtonDestroyed.jpg",
		"text": {
	       "headline": "Apocalypse",
	       "text":     "The end of all things...?"
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/inthehouse.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["world-at-war", "fallout-wasteland", "survivors-surface", "mutant-uprising", "mutant-mecca", "hitler-returns", "apex-man", "alien-visit", "second-mutant-uprising"],
		era_identifiers: ["nuclear-fallout", "mutant-uprisings", "church-of-pure", "great-partnership"],
		b_is_reality: false
	},
	{
		result_identifier: "stalemate",
		title: "Stalemate",
		preview_description: "If the cold war continued...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/stalemate.jpg",
		"text": {
	       "headline": "Stalemate",
	       "text":     "If the cold war continued..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/Beethoven-Moonlight+Sonata+(Mvt.+1).mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["ecomcon-coup", "soviets-withdraw", "sub-fires-pearl-harbor", "trade-war-china", "capitalism-end", "gladio-uprising-ussr", "three-nations", "massive-surveys", "war-changes", "new-grammar"],
		era_identifiers: ["china-trade-war", "eastern-uprisings", "big-brother"],
		b_is_reality: false
	},
	{
		result_identifier: "sub-warfare",
		title: "Breathing Underwater...",
		preview_description: "Justification at the Expense of Sanity...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/submarine.jpg",
		"text": {
	       "headline": "Breathing Underwater...",
	       "text":     "Justification at the Expense of Sanity..."
	   },
	   background_music_url: "https://s3-us-west-1.amazonaws.com/historyhouse/audio/timeline/Samuel+Barber+-+Adagio+for+Strings.mp3",
		experience_identifier: "cuban_missile_crises",
		event_identifiers: ["russian-sub-fires-on-florida", "us-destroys-leningrad", "kru-calls-ceasefire", "guantanamo-bay-pullout", "denuclearization-treaty", "jfk-assasinated-beach", "miracle-fail", "bobby-kennedy-elected", "environmental-relief-effort", "diversity-flourishes", "global-reserve-currency", "crypto-economic-collapse","alien-purification"],
		era_identifiers: ["nuclear-scare", "environmental-relief", "crypto-collapse", "alien-purification"],
		b_is_reality: false
	},
];

exports.presetData = results;