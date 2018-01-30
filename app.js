'use strict';

let express = require('express');
let app = express();

const path = require('path');
const expressValidator = require('express-validator');
const parseurl = require('parseurl');

var server = require('http').createServer(app);
//var io = require('socket.io')(server);
app.set('port', (process.env.PORT || 3000));

//MARK: MIDDLEWARE
var bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(standardLogs);
app.use(standardSecurity);

//Mark: Route Vars
var Result = require('./routes/Result.js');


//MARK: ROUTES
//Public Routes
var publicRouter = express.Router();
publicRouter.get('/', function(req, res) {
	res.status(200).json({"message":"Server Online"});
});
publicRouter.get('/results/:resultkey', Result.getResult);
app.use('/', publicRouter);


// Listen
app.listen(app.get('port'), function() {
	console.log('Node app is running on port', app.get('port'));
});