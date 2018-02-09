import React, { Component } from 'react';
import Channel from 'jschannel';
import UHIFrame from './UHIFrame';

class ExperienceView extends Component {

	constructor(props) {
		super(props);
		//this.onCTXMessage = this.onCTXMessage.bind(this);
	}

	render() {
		return (
			<div>
				<h1>VIDEO:</h1>
				<UHIFrame src="http://dev.eko.studio/?devhost=0.0.0.0%3A8000"></UHIFrame>
			</div>
		);
	}

	// onCTXMessage(message)
	// {
	// 	console.log("Getting message: " + message);
	// 	if (message.data && message.data.decisionHistory)
	// 	{
	// 		console.log(message.origin);
	// 		if (message.origin == "http://0.0.0.0:8000")
	// 		{
	// 		  console.log("Proper origin");
	// 		}
	// 		console.log("react message received" + JSON.stringify(message.data));
	// 	}
	// }

}

export default ExperienceView