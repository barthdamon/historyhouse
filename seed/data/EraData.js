'use strict';

let express = require('express');
let app = express();

let statusQuo = require('./eras/statusQuoEras.json');
let conquerers = require('./eras/conquerersEras.json');

let eras = statusQuo.eras;
Array.prototype.push.apply(eras, conquerers.eras);

exports.presetData = eras;