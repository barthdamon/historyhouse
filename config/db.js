'use strict'

var express = require('express');
var app = express();
var mongoose = require('mongoose');

var env = process.env.NODE_ENV;
mongoose.connect(env === "development" ? 'mongodb://localhost/historyhouse' : process.env.PROD_MONGODB, { useNewUrlParser: true }).
  catch(error => {
  	throw error;
  });

module.exports = mongoose;