'use strict';

let express = require('express');
let app = express();

let statusQuo = require('./events/statusQuo.json');
let conquerers = require('./events/conquerers.json');
let apocalypse = require('./events/apocalypse.json');
let higherGround = require('./events/higherGround.json');
let stalemate = require('./events/stalemate.json');

let events = statusQuo.events;
Array.prototype.push.apply(events, conquerers.events, apocalypse.events, higherGround.events, stalemate.events);


exports.presetData = events;