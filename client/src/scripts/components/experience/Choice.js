import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player'

class Choice extends Component {

  static propTypes = {
    choice: PropTypes.object.isRequired,
    choiceSelected: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.onChoiceClicked = this.onChoiceClicked.bind(this);
  }

  onChoiceClicked()
  {
    this.props.choiceSelected(this.props.choice);
  }

  render() {
    var choiceStyle = {
      backgroundColor: 'rgba(192, 192, 192, 0.5)',
      cursor: 'pointer'
    }

    console.log("Rendering: " + this.props.choice.choice_identifier);
    return (
      <div>
        <a>
          <div style={choiceStyle}onClick={this.onChoiceClicked}>
            <h1>{this.props.choice.title}</h1>
          </div>
        </a>
      </div>
    )
  }
}

export default connect()(Choice)