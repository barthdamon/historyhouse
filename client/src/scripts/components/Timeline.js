import React, { Component } from 'react';
// import TimelineJS from 'timelinejs';
import PropTypes from 'prop-types';

class Timeline extends Component {

	// selected timeline object, determines what gets displayed in the timeline display

	static propTypes = {
		result: PropTypes.object,
		events: PropTypes.array
	};

	constructor(props) {
		super(props);
		this.formatTimeline = this.formatTimeline.bind(this);
		this.formatEvent = this.formatEvent.bind(this);

		this.state = {
			timelineEvents: [],
			selectedEvent: {}
		}
	}

	componentDidMount() {
		console.log("EVENTS: " + JSON.stringify(this.props.events));
		console.log("RESULT: " + JSON.stringify(this.props.result));
   	this.formatTimeline();
  	}

	formatTimeline()
	{
		var formattedEvents = [];
		var resultEvents = this.props.events;
		for (var i = 0; i < resultEvents.length; i++) {
			formattedEvents.push(this.formatEvent(resultEvents[i]));
		}
		console.log("FORMATTED EVENTS: " + JSON.stringify(formattedEvents));
		console.log("SELECTED EVENT: " + JSON.stringify(formattedEvents[0]));

		if (formattedEvents.length > 0)
		{
			this.setState({
		      timelineEvents: formattedEvents,
		      selectedEvent: formattedEvents[0]
			});

			console.log("SELECTED EVENT IN STATE: " + JSON.stringify(this.state.selectedEvent));
		}
		else
		{
			//throw error?
		}
	}

	formatEvent(eventJson)
	{
		return eventJson;
	}

	render() {
		return (
			<div>
				<p>{JSON.stringify(this.state.selectedEvent)}</p>
			</div>
		);
	}
}

export default Timeline