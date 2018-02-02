import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../redux/actions';
import PropTypes from 'prop-types';

class App extends Component {
  static propTypes = {
    state: PropTypes.object.isRequired
  };

  render() {
    return (
      <div>
        <h1>Refolded History</h1>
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
