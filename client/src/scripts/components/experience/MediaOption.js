import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player'

class MediaOption extends Component {

  static propTypes = {
    mediaOption: PropTypes.object.isRequired,
    mediaOptionSelected: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.onOptionClicked = this.onOptionClicked.bind(this);
  }

  onOptionClicked()
  {
    this.props.mediaOptionSelected(this.props.mediaOption);
  }

  render() {
    var optionStyle = {
      backgroundColor: 'rgba(0, 0, 192, 0.5)',
      cursor: 'pointer'
    }

    console.log("Rendering: " + this.props.mediaOption.media_option_identifier);
    return (
      <div>
        <a>
          <div style={optionStyle}onClick={this.onOptionClicked}>
            <h1>{this.props.mediaOption.title}</h1>
          </div>
        </a>
      </div>
    )
  }
}

export default connect()(MediaOption)