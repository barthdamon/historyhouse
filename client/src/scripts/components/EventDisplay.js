import React, { Component } from 'react';
import PropTypes from 'prop-types';

class EventDisplay extends Component {

	static propTypes = {
		event: PropTypes.object
	};

	render() {
		return (<div>{this.props.event.title}</div>);
	}

}


export default EventDisplay