import React, { Component } from 'react';
import ReactDOM from 'react-dom';

//import TimelineCSS from '../../../node_modules/timelinejs3/compiled/css/timeline.css';
//import TimelineJS from 'timelinejs3';
// import HorizontalTimeline from 'react-horizontal-timeline';
import Script from 'react-load-script';
import EventDisplay from './EventDisplay.js';
//import ReactTimeline from 'react-timeline';
import PropTypes from 'prop-types';

class Timeline extends Component {

	// selected timeline object, determines what gets displayed in the timeline display

	/*TODO:
	1) make test case easier
	2) get timeline working
	3) format timeline
	*/

	static propTypes = {
		result: PropTypes.object,
		events: PropTypes.array
	};

	constructor(props) {
		super(props);
		this.getDatesFromEvents = this.getDatesFromEvents.bind(this);
		//this.loadScript = this.loadScript.bind(this);

		this.state = {
			timelineDates: [],
			selected: 0,
			previous: 0
		}

		console.log("EVENTS: " + JSON.stringify(this.props.events));
		console.log("RESULT: " + JSON.stringify(this.props.result));
	}

	componentDidMount() {
		//createStoryJS(this.props);
		window.loadTimeline("Hey There!");
		//window.test();
		// var timeline = new window.TL.Timeline('timeline-embed',
  //     'https://docs.google.com/spreadsheets/d/1cWqQBZCkX9GpzFtxCWHoqFXCHg-ylTVUWlnrdYMzKUI/pubhtml');
  	}

  	getDatesFromEvents()
  	{
		var timelineDates = [];
		var resultEvents = this.props.events;
		for (var i = 0; i < resultEvents.length; i++) {
			timelineDates.push(resultEvents[i].year);
			console.log("Date added: " + resultEvents[i].year);
		}

		this.setState({
			timelineDates: timelineDates,
		   value: 0,
			previous: 0
		});
  	}

	render() {
		return (
			<div id='timeline-embed' styles={{width: "100px", height: "600px"}}>
			</div>
		);
	}


}





export default Timeline