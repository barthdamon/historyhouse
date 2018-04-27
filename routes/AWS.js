'use strict';

let express = require('express');
let app = express();
let AWS = require('aws-sdk');
var Promise = require('bluebird');

// Amazon s3 config
const s3 = new AWS.S3();
AWS.config.update(
	{
		// accessKeyId: process.env.AWS_ACCESS_KEY_ID,
		// secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
		subregion: 'us-west-1',
	}
);

AWS.config.setPromisesDependency(Promise);

exports.getFile = function(req, res) {
	let fileKey = req.params.fileKey;
	console.log("Trying to get image from aws...");

	var params = {
  		Bucket: "historyhouse", 
  		Key: fileKey
 	};

	s3.getObject(params).promise()
		.then(data => {
			console.log("DATA: " + data);
			res.sendFile(data);
		})
		.catch(err => {
			console.log("ERROR: " + err);
			res.status(400).json({message: "Error getting aws media: " + err});
		})
	.done();
}