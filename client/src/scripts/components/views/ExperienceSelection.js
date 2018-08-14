import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Router, Route, IndexRoute, Link, hashHistory } from 'react-router-dom'
import { Grid, Button, Header, Image } from 'semantic-ui-react';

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
		return (
			<Grid.Row style={{height:'300px', width:'auto'}}>
				<Grid.Column width={2}>
				</Grid.Column>
				<Grid.Column width={12} style={{cursor:'pointer'}}>
					<Link to={`/view`} onClick={this.onClick}>
						<Header 
	                  as='h1'
	                  textAlign='center'
	                >
							{this.props.experience.title}
						</Header>
						<Image 
							src={this.props.experience.preview_image}
							centered
							style={{height:'100%', width:'auto'}}
						/>
						<Header 
	                  as='h2'
	                  textAlign='center'
	                >
							{"Play"}
						</Header>
					</Link>
				</Grid.Column>
				<Grid.Column width={2}>
				</Grid.Column>
			</Grid.Row>
		);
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