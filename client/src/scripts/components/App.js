import React, { Component } from 'react';
import { Router, Route, IndexRoute, Link, hashHistory } from 'react-router-dom'
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import PropTypes from 'prop-types';

import actions from '../redux/actions';
import './main.css';

import Home from './views/Home.js';
import ExperienceView from './views/ExperienceView.js';
import Timeline from './result/Timeline.js';


class App extends Component {
  static propTypes = {
    state: PropTypes.object.isRequired
  };

  render() {
    return (
      <div className="button">
        <h1>Remake History</h1>
        <ul>
          <li>
            <Link to={`/view`}>
            View
            </Link>
          </li>
          <li>
            <Link to={`/timeline`}>
            Timeline
            </Link>
          </li>
          <li>
            <Link to={`/`}>
            Home
            </Link>
          </li>
        </ul>
        <Route exact path="/" component={Home}/>
        <Route path="/view" component={ExperienceView}/>
        <Route path="/timeline" component={Timeline}/>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    state
  };
}

function mapDispatchToProps(dispatch) {
  return {
    actions: bindActionCreators(actions, dispatch)
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(App);
