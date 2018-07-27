'use strict';

let express = require('express');
let app = express();

let branches = [
	{
		branch_identifier: "branch-one",
		title: "Missiles Found",
		preview_description: "The Joint Chiefs explain why the United States has to act.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/cabinet.jpg",
		branch_length: 2,
		experience_identifier: "cuban-missile-crises",
		description: "First test branch",
		video_url: "https://player.vimeo.com/video/274913681?background=1&muted=0&loop=0",
		media_option_identifiers: ["icbm-missile-photos","missile-target-range"],
		choice_identifiers: ["choice-one", "choice-two"],
		default_choice_identifier: "choice-one"
	},
	{
		branch_identifier: "branch-two",
		title: "Blockade",
		preview_description: "A blockade is the best way to escalate while staying firm on Cuba.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/blockade.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "blockade",
		video_url: "https://player.vimeo.com/video/278400987?background=1&muted=0&loop=0",
		media_option_identifiers: ["letter-to-khruschev"],
		choice_identifiers: ["choice-two-removeWish", "choice-four-noChanges"],
		default_choice_identifier: "choice-four-noChanges"
	},
	{
		branch_identifier: "branch-three",
		title: "Strike!",
		preview_description: "The United States will not tolerate offensive missiles on Cuban soil.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/strike.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "strikes",
		video_url: "https://player.vimeo.com/video/274789116?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "allout-strike"
	},

	//POST LETTER CHANGES
	{
		branch_identifier: "branch-two-kruresponds",
		title: "No Letter Changes",
		preview_description: "We can't have Khruschev thinking we are being too unreasonable",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/rusk.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "strikes",
		video_url: "https://player.vimeo.com/video/280662068?background=1&muted=0&loop=0",
		media_option_identifiers: ["kru-threat-response"],
		choice_identifiers: ["choice-four-high", "choice-four-firm"],
		default_choice_identifier: "choice-four-firm"
	},
	{
		branch_identifier: "branch-two-kruresponds-higherground",
		title: "Higher Ground",
		preview_description: "Show Soviet aggression to the world.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/bobby.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "higher ground",
		video_url: "https://player.vimeo.com/video/278401575?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "higher-ground"
	},
	{
		branch_identifier: "branch-two-kruresponds-stayfirm",
		title: "Stay Firm",
		preview_description: "Follow through with the blockade, despite Soviet threats.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/lemay.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "stay firm",
		video_url: "https://player.vimeo.com/video/278403309?background=1&muted=0&loop=0",
		media_option_identifiers: ["the-football"],
		choice_identifiers: ["choice-four-firm-whiteout", "choice-four-firm-sixtysix"],
		default_choice_identifier: "choice-four-firm-sixtysix"
	},
	{
		branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse",
		title: "Apocalypse",
		preview_description: "The world has changed...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/bunker2.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "apocalypse",
		video_url: "https://player.vimeo.com/video/278403975?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: ["choice-four-firm-givebag", "choice-four-firm-reachforgun"],
		default_choice_identifier: "choice-four-firm-reachforgun"
	},
	{
		branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse-giveBag",
		title: "Give Bag",
		preview_description: "Just give these people what they want and get back to the bunker...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/bag.png",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "give bag",
		video_url: "https://player.vimeo.com/video/280638207?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "apocalypse"
	},
	{
		branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse-noBag",
		title: "Keep Bag",
		preview_description: "You have a gun. Don't give him your bag!",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/noBag.png",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "keep bag",
		video_url: "https://player.vimeo.com/video/280638186?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "apocalypse"
	},

	// POST BLOCKADE
	{
		branch_identifier: "branch-four",
		title: "Tail, don't Pursue",
		preview_description: "Let's not step outside our boundaries...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/generalsAdvising.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "Tail, don't Pursue",
		video_url: "https://player.vimeo.com/video/281883486?background=1&muted=0&loop=0",
		media_option_identifiers: ["kru-first-response", "kru-second-response"],
		choice_identifiers: ["choice-five-privateDeal", "choice-five-noTurkey"],
		default_choice_identifier: "choice-five-noTurkey"	
	},
	{
		branch_identifier: "branch-four-private-deal",
		title: "Private Deal",
		preview_description: "Last ditch effort for diplomacy.",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/debating1.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "private deal",
		video_url: "https://player.vimeo.com/video/280834992?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "status-quo"
	},
	{
		branch_identifier: "branch-four-no-turkey",
		title: "No Turkey",
		preview_description: "The United States needs to draw the line somewhere...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/debating3.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "no turkey",
		video_url: "https://player.vimeo.com/video/280801765?background=1&muted=0&loop=0",
		media_option_identifiers: ["letter-to-khruschev"],
		choice_identifiers: ["choice-five-noTurkey-meetMary", "choice-five-noTurkey-noMary"],
		default_choice_identifier: "choice-five-noTurkey-meetMary"
	},
	{
		branch_identifier: "branch-four-no-turkey-postMary",
		title: "Interrupted...",
		preview_description: "....",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/jfkPostMarylin.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "interrupted",
		video_url: "https://player.vimeo.com/video/280833494?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "stalemate"
	},


	// PURSUE SHIPS
	{
		branch_identifier: "branch-five",
		title: "Soviet Ships Approach...",
		preview_description: "When talk meets action...",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/shipsApproach.jpg",
		branch_length: 2,
		experience_identifier: "cuban-missile-crises",
		description: "When talk meets action...",
		video_url: "https://player.vimeo.com/video/281850229?background=1&muted=0&loop=0",
		media_option_identifiers: ["kru-real-first-response", "map-approaching-ships"],
		choice_identifiers: ["choice-six", "choice-six-pursue"],
		default_choice_identifier: "choice-six-pursue"
	},
	{
		branch_identifier: "branch-five-pursue",
		title: "Pursuit!",
		preview_description: "Snap the stick, get the carrot!",
		preview_image: "https://s3-us-west-1.amazonaws.com/historyhouse/thumbnails/pursuit.jpg",
		branch_length: 1,
		experience_identifier: "cuban-missile-crises",
		description: "interrupted",
		video_url: "https://player.vimeo.com/video/281869067?background=1&muted=0&loop=0",
		media_option_identifiers: [],
		choice_identifiers: [],
		branch_result_identifier: "sub-warfare"
	}

];

exports.presetData = branches;
