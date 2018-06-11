'use strict';

let express = require('express');
let app = express();

let statusQuo = require('./events/statusQuo.json');
let conquerers = require('./events/conquerers.json');

let events = statusQuo.events;
Array.prototype.push.apply(events, conquerers.events);


exports.presetData = events;