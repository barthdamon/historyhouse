import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

class ExperienceSelection extends Component {
	static propTypes = {
		experience: PropTypes.object
	};

	constructor(props) {
		super(props);
		this.onClick = this.onClick.bind(this);
		this.handlers = createHandlers(this.props.dispatch);
	}

	render() {
		console.log("Experience selection made");
		return (<div onClick={this.onClick}>
			{this.props.experience.title}
		</div>);
	}

	onClick()
	{
		this.handlers.experienceSelected(this.props.experience);
	}
}

let createHandlers = function(dispatch) {
	let experienceSelected = function(inExperience) {
		dispatch(actions.loadExperience(inExperience));
	};

	return {
		experienceSelected
	};
}

export default connect()(ExperienceSelection)