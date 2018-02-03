import React, { Component } from 'react';
import Channel from 'jschannel';
import UHIFrame from './UHIFrame';

class ExperienceView extends Component {

	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div>
				<h1>VIDEO:</h1>
				<UHIFrame onLoad={this.onIFrameLoad.bind(this)} src="http://dev.eko.studio/?devhost=0.0.0.0%3A8000"></UHIFrame>
			</div>
		);
	}
	//http://0.0.0.0:8000/embed.html?devhost=0.0.0.0%253A8000&amp;allowiphonehls=true&amp;allowiphonecanvaseek=true&amp;embedderversion=2.0.0&amp;slug=dummyID_1517639071297&amp;loaderUrl=https%3A%2F%2Fvideo.helloeko.com%2Fresources%2Fjs%2Floaderdev%2FdummyID_1517639071297.min.gz.js%3Furl%3Dhttp%253A%252F%252F0.0.0.0%253A8000%252Fembed.html&amp;embedapi=true&amp;embedapiuid=1517639094104&amp;autoload=false
//https://pbojinov.github.io/iframe-communication/iframe.html
//http://dev.eko.studio/?devhost=0.0.0.0%3A8000
	// onExperienceResult(eventparams)
	// {
	// 	console.log("EXPERIENCE RESULT RECIEVED");
	// 	console.log(eventparams.origin);
	// 	console.log(eventparams.data);
	// }

	onIFrameLoad(contentWindow)
	{
		// console.log("CONTENTWINDOW:");
		// console.log(contentWindow);
		// if (contentWindow.window)
		// {
		// 	console.log("Building Parent Channel");
		// 	var chan = Channel.build({
		// 		window: contentWindow,
		// 		origin: "http://localhost:3000",
		// 		scope: "resultScope",
		// 		onReady: function() {
		// 			console.log("PARENT CHANNEL is ready!");
		// 			chan.bind("result_determined", function(trans, params) {
		// 				console.log("RESULT DETERMINED");
		// 				console.log(params.resultid);
		// 			});

		// 			chan.call({
  //   					method: "reverse",
  //   					params: "testing",
  //   					success: function(v) {
  //       					console.log(v);
  //   					}
		// 			});
		// 		}
		// 	});
		// }
	}

}

export default ExperienceView