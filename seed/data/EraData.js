'use strict';

let express = require('express');
let app = express();

let statusQuo = require('./eras/statusQuoEras.json');
let conquerers = require('./eras/conquerersEras.json');
let apocalypse = require('./eras/apocalypseEras.json');
let higherGround = require('./eras/higherGroundEras.json');
let stalemate = require('./eras/stalemateEras.json');
let subWarfare = require('./eras/subWarfareEras.json');

let eras = statusQuo.eras;
Array.prototype.push.apply(eras, conquerers.eras);
Array.prototype.push.apply(eras, apocalypse.eras);
Array.prototype.push.apply(eras, higherGround.eras);
Array.prototype.push.apply(eras, stalemate.eras);
Array.prototype.push.apply(eras, subWarfare.eras);

exports.presetData = eras;