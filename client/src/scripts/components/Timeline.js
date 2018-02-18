import React, { Component } from 'react';

//import TimelineCSS from '../../../node_modules/timelinejs3/compiled/css/timeline.css';
// import TimelineJS from '../../../node_modules/timelinejs3/compiled/js/timeline.js';
//import TimelineJS from 'timelinejs3';
import HorizontalTimeline from 'react-horizontal-timeline';
import Script from 'react-load-script';
import EventDisplay from './EventDisplay.js';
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

		this.state = {
			timelineDates: [],
			selected: 0,
			previous: 0
		}

		console.log("EVENTS: " + JSON.stringify(this.props.events));
		console.log("RESULT: " + JSON.stringify(this.props.result));
	}

	componentDidMount() {
		console.log("EVENTS: " + JSON.stringify(this.props.events));
		console.log("RESULT: " + JSON.stringify(this.props.result));
  		this.getDatesFromEvents();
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


	// formatTimeline()
	// {
	// 	var formattedEvents = [];
	// 	var resultEvents = this.props.events;
	// 	for (var i = 0; i < resultEvents.length; i++) {
	// 		formattedEvents.push(this.formatEvent(resultEvents[i]));
	// 	}
	// 	console.log("FORMATTED EVENTS: " + JSON.stringify(formattedEvents));
	// 	console.log("SELECTED EVENT: " + JSON.stringify(formattedEvents[0]));

	// 	if (formattedEvents.length > 0)
	// 	{
	// 		this.setState({
	// 	      timelineEvents: formattedEvents,
	// 	   	value: 0,
	// 			previous: 0
	// 		});

	// 		console.log("SELECTED EVENT IN STATE: " + JSON.stringify(this.state.selectedEvent));
	// 	}
	// 	else
	// 	{
	// 		//throw error?
	// 	}
	// }

	// formatEvent(eventJson)
	// {
	// 	return eventJson;
	// }

	render() {
		return (
			 <div id="timeline">
				<p>{JSON.stringify(this.props.events[this.state.selected])}</p>
				<div style={{ width: '60%', height: '100px', margin: '0 auto' }}>
	          	<HorizontalTimeline
	            index={this.state.selected}
	            indexClick={(index) => {
	              this.setState({ selected: index, previous: this.state.selected });
	            }}
	            values={this.state.timelineDates} />
	        	</div>
	        	<div className='text-center'>
					<EventDisplay event={this.props.events[this.state.selected]}/>
	        	</div>
			</div>
		);
	}
}

export default Timeline