'use strict';

let express = require('express');
let app = express();

let choices = [
	{
		choice_identifier: "choice-one",
		title: "Blockade",
		selected_branch_identifier: "branch-two",
		time_to_present: 286,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-two",
		title: "Strike",
		selected_branch_identifier: "branch-three",
		time_to_present: 286,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-two-removeWish",
		title: "Remove Sentence",
		selected_branch_identifier: "branch-five",
		time_to_present: 122,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-noChanges",
		title: "No Changes",
		selected_branch_identifier: "branch-two-kruresponds",
		time_to_present: 122,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-high",
		title: "High Ground",
		selected_branch_identifier: "branch-two-kruresponds-higherground",
		time_to_present: 120,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-firm",
		title: "Stay Firm",
		selected_branch_identifier: "branch-two-kruresponds-stayfirm",
		time_to_present: 120,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-firm-whiteout",
		title: "Whiteout",
		selected_branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse",
		time_to_present: 189,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-firm-sixtysix",
		title: "Order 66",
		selected_branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse",
		time_to_present: 189,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-firm-givebag",
		title: "Give Bag",
		selected_branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse-giveBag",
		time_to_present: 66,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-four-firm-reachforgun",
		title: "Keep Bag",
		selected_branch_identifier: "branch-two-kruresponds-stayfirm-apocalypse-noBag",
		time_to_present: 66,
		available_timeframe: -1,
	},
	//BEGIN POST BLOCKADE
	{
		choice_identifier: "choice-five-privateDeal",
		title: "Private Deal",
		selected_branch_identifier: "branch-four-private-deal",
		time_to_present: 363,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-five-noTurkey",
		title: "No Turkey",
		selected_branch_identifier: "branch-four-no-turkey",
		time_to_present: 363,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-five-noTurkey-meetMary",
		title: "Okay...",
		selected_branch_identifier: "branch-four-no-turkey-postMary",
		time_to_present: 61,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-five-noTurkey-noMary",
		title: "No.",
		selected_branch_identifier: "branch-four-no-turkey-postMary",
		time_to_present: 61,
		available_timeframe: -1,
	},

	//PURSUE SHIPS
	{
		choice_identifier: "choice-six",
		title: "Tail",
		selected_branch_identifier: "branch-four",
		time_to_present: 290,
		available_timeframe: -1,
	},
	{
		choice_identifier: "choice-six-pursue",
		title: "Pursue",
		selected_branch_identifier: "branch-five-pursue",
		time_to_present: 290,
		available_timeframe: -1,
	}

];

exports.presetData = choices;

//		time_to_present: 286,