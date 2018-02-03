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
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
// app.use(standardLogs);
// app.use(standardSecurity);

// app.get(/^socket.io.js$/, function(req, res) {
// 	res.setHeader('Access-Control-Allow-Origin', 'TRUE');
// 	// Request headers you wish to allow
// 	res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
// 	res.sendfile('socket.io.js');
// });

// app.all('/', function(req, res, next) {
// 	res.header("Access-Control-Allow-Origin", "*");
// 	res.header("Access-Control-Allow-Headers", "X-Requested-With");
// 	next();
// });

if (process.env.NODE_ENV === 'production') {
  app.use(express.static('client/build'));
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
var Result = require('./routes/Result.js');
var Experience = require('./routes/Experience.js');

//MARK: ROUTES
var publicRouter = express.Router();
publicRouter.get('/', function(req, res) {
	res.status(200).json({"message":"Server Online"});
});

publicRouter.get('/results/:resultkey', Result.getResultRoute);
publicRouter.get('/experiences/', Experience.getExperiences);

publicRouter.post('/experience_finished', function(req, res) {
	Experience.experienceFinished(req)
	.then((resultData) => {
		// broadcast the socket with result data
		io.local.emit('result_recorded', resultData);
		res.status(200, {"message": "Result recorded"});
	})
	.catch((err) => {
		res.status(401, {"message": "Result recording failed"});
	})
	.done();
});

app.use('/', publicRouter);


// Listen
app.listen(app.get('port'), function() {
	console.log('Node app is running on port', app.get('port'));
});