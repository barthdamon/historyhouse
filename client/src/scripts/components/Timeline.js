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

	static propTypes = {
		result: PropTypes.object
	};

	constructor(props) {
		super(props);
		//this.loadScript = this.loadScript.bind(this);

		// console.log("EVENTS: " + JSON.stringify(this.props.events));
		// console.log("RESULT: " + JSON.stringify(this.props.result));
	}

	componentDidMount() {
		// var resultJson = {};
		// resultJson.title = this.props.result.result;
		// resultJson.events = this.props.events;
		// resultJson.eras = this.props.result.eras;
		//var formattedJSON = JSON.stringify(resultJson);
		console.log(this.props.result);
		//createStoryJS(this.props);
		window.loadTimeline(this.props.result);
		//window.test();
		// var timeline = new window.TL.Timeline('timeline-embed',
  //     'https://docs.google.com/spreadsheets/d/1cWqQBZCkX9GpzFtxCWHoqFXCHg-ylTVUWlnrdYMzKUI/pubhtml');
  	}

	render() {
		return (
			<div id='timeline-embed' style={{width: "100%", height: "600px"}}>
			</div>
		);
	}


}





export default Timeline