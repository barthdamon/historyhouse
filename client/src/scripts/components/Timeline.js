import React, { Component } from 'react';
import PropTypes from 'prop-types';

class Timeline extends Component {

	static propTypes = {
		result: PropTypes.object
	};

	constructor(props) {
		super(props);
	}

	componentDidMount() {
		//console.log(this.props.result);
		window.loadTimeline(this.props.result);
  	}

	render() {
		return (
			<div id='timeline-embed' style={{width: "100%", height: "600px"}}>
			</div>
		);
	}


}





export default Timeline