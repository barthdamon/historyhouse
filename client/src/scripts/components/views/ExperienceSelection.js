import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Router, Route, IndexRoute, Link, hashHistory } from 'react-router-dom'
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
		return (<Link to={`/view`} onClick={this.onClick}><div>
			{this.props.experience.title}
		</div></Link>);
	}

	onClick()
	{
		this.handlers.experienceSelected(this.props.experience);
	}
}

let createHandlers = function(dispatch) {
	let experienceSelected = function(inExperience) {
		dispatch(actions.loadExperience(inExperience.experience_identifier));
	};

	return {
		experienceSelected
	};
}

export default connect()(ExperienceSelection)