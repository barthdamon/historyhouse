'use strict';

let express = require('express');
let app = express();

const path = require('path');
const expressValidator = require('express-validator');
const parseurl = require('parseurl');

var server = require('http').createServer(app);
//var io = require('socket.io')(server);
app.set('port', (process.env.PORT || 3001));

//MARK: MIDDLEWARE
var bodyParser = require('body-parser');
var cors = require('./middleware/cors.js');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors);

if (process.env.NODE_ENV != 'development') {
  app.use(express.static(__dirname + 'client/build'));
}

//Mark: Socket
var io = require('socket.io')(server);
// io.set('origins', '*:*');
io.on('connection', (client) => {
	console.log("client connected");
	// client.on('experience_finished', function(socket, data){
	// 	console.log(data);
	// 	socket.broadcast.emit('experience_result', data.result);
	// });
	client.on('disconnect', function(){});
});

//Mark: Route Vars
var Experience = require('./routes/Experience.js');
var Branch = require('./routes/Branch.js');
var AWS = require('./routes/AWS.js');

//MARK: ROUTES
var publicRouter = express.Router();
publicRouter.get('/', function(req, res) {
	res.status(200).json({"message":"Server Online"});
});

publicRouter.get('/experiences', Experience.getExperiences);
publicRouter.post('/experienceFinished', Experience.experienceFinished);

publicRouter.get('/branches/:experienceId', Branch.getBranchesForExperience);
publicRouter.get('/aws/mediaDisplays/:fileKey', AWS.getFile);

app.use('/', publicRouter);


// Listen
app.listen(app.get('port'), function() {
	console.log('Node app is running on port', app.get('port'));
});