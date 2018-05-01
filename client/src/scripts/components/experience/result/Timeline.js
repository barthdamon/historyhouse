import React, { Component } from 'react';
import PropTypes from 'prop-types';

class Timeline extends Component {

	static propTypes = {
		result: PropTypes.object
	};

	constructor(props) {
		super(props);
		this.getResultHeader = this.getResultHeader.bind(this);
	}

	componentDidMount() {
		//console.log(this.props.result);
		window.loadTimeline(this.props.result);
  	}

  	getResultHeader() {
  		if (this.props.result.title.b_is_reality)
  		{
  			return (
  				<h1>You Remember History...</h1>
  			);
  		}
  		else
  		{
  			return (
  				<h1>You Remade History...</h1>
  			);
  		}
  	}

	render() {
		return (
			<div>
				{this.getResultHeader()}
				<div id='timeline-embed' style={{width: "100%", height: "600px"}}>
				</div>
			</div>
		);
	}
}





export default Timeline