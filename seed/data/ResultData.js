'use strict';

let express = require('express');
let app = express();

let results = [
	{
		name: "to_be",
	   "text": {
	       "headline": "YOU ARE",
	       "text":     "Was meant to be!"
	   },
		experienceName: "cuban_missile_crises",
		decisionHistory: ["node_beginning_4d49b0", "node_to_be_d491e7"],
		eventNames: ["first_event", "second_event"],
		eraNames: ["first_era", "second_era"]
	},
	{
		name: "not_to_be",
		"text": {
	       "headline": "YOU WERE NOT",
	       "text":     "Wasn't meant to be..."
	   },
		experienceName: "cuban_missile_crises",
		decisionHistory: ["node_beginning_4d49b0", "node_not_to_be_c05d32"],
		eventNames: ["first_event", "second_event"],
		eraNames: ["first_era", "second_era"]
	}
];

exports.presetData = results;


 // 	"title": {
 //            "text": {
 //                "headline": "Eras Test",
 //                "text":     "Events in the 7th century from https://en.wikipedia.org/wiki/Timeline_of_the_Middle_Ages"
 //            }
 //    },
 //    "eras": [
 //        {
 //            "start_date": {
 //                "year":         "600"
 //            },
 //            "end_date": {
 //                "year":         "650"
 //            },
 //            "text": {
 //                "headline": "Era Test 600-650"
 //            }
 //        },
 //        {
 //            "start_date": {
 //                "year":         "650"
 //            },
 //            "end_date": {
 //                "year":         "700"
 //            },
 //            "text": {
 //                "headline": "Era Test 650-700"
 //            }
 //        },
 //        {
 //            "start_date": {
 //                "year":         "700"
 //            },
 //            "end_date": {
 //                "year":         "720"
 //            },
 //            "text": {
 //                "headline": "Era Test 700-720"
 //            }
 //        }
 //    ],
 //    "events": [
 //        {
 //            "start_date": {
 //                "year":     "602"
 //            },
 //            "end_date": {
 //                "year":     "629"
 //            },
 //            "media": {
 //                "url": "https://en.wikipedia.org/wiki/Roman-Persian_Wars"
 //            },
 //            "background": {
 //        "opacity":"50",
 //                "url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/HumiliationValerianusHolbein.jpg"
 //            },
 //            "text": {
 //                "headline": "Last great Roman-Persian War.",
 //                "text": "Long conflict leaves both empires exhausted and unable to cope with the newly united Arab armies under Islam in the 630s"
 //            }
 //        },
 //      ]
 //    }