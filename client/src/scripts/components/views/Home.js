import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';

import ExperienceSelection from './ExperienceSelection';

let createHandlers = function(dispatch) {
  let getExperiences = function() {
    dispatch(actions.getExperiences());
  };

  return {
    getExperiences,
  };
}

class Home extends Component {

	constructor(props) {
		super(props);
		this.handlers = createHandlers(this.props.dispatch);
	}

	componentDidMount() {
		this.handlers.getExperiences();
  }

	render() {
    console.log("rendering with experiences");
    if (this.props.availableExperiences)
    {
      var availableExperiences = this.props.availableExperiences.map((selection) => {
        let selectionKey = selection.experience_identifier;
        return <li key={selectionKey}><ExperienceSelection experience={selection}></ExperienceSelection></li>;
      });

      return <div><ul>{availableExperiences}</ul></div>;
    }
    else
    {
      // show loading screen if available experieinces doesn't exist yet...
      return <div>Loading...</div>
    }
	}

}

function mapStateToProps(state) {
  return { 
    availableExperiences: state.reducer.availableExperiences,
  };
}


export default connect(mapStateToProps)(Home);
