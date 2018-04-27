'use strict';

let express = require('express');
let app = express();

var cors = require('cors');

var whitelist = [
   'http://0.0.0.0:8000',
   'http://localhost:3000',
   'https://s3-us-west-1.amazonaws.com/historyhouse'
];

var corsOptions = {
    origin: function(origin, callback){
        var originIsWhitelisted = whitelist.indexOf(origin) !== -1;
        callback(null, originIsWhitelisted);
    },
    credentials: true
};

module.exports = cors(corsOptions);