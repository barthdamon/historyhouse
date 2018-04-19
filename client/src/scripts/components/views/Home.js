import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ExperienceSelection from './ExperienceSelection';

class Home extends Component {

  static propTypes = {
    experienceSelections: PropTypes.array
  };

	constructor(props) {
		super(props);
		// this.listenForFrameLoad = this.listenForFrameLoad.bind(this);
		// this.onCTXMessage = this.onCTXMessage.bind(this);
		this.handlers = createHandlers(this.props.dispatch);
	}

	componentDidMount() {
		this.handlers.getExperiences();
  }

	render() {
    if (this.props.experienceSelections)
    {
      var experienceSelections = this.props.experienceSelections.map((selection) => {
        return <li><ExperienceSelection experience={selection}></ExperienceSelection></li>;
      });

      return <div><ul>{experienceSelections}</ul></div>;
    }
    else
    {
      // show loading screen if available experieinces doesn't exist yet...
      return <div>Loading...</div>
    }
	}

}

let createHandlers = function(dispatch) {
  let getExperiences = function() {
    dispatch(actions.getExperiences());
  };

  return {
    getExperiences
  };
}



export default connect()(Home)