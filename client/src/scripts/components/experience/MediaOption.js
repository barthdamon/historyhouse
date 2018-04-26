import React, { Component } from 'react';
import PropTypes from 'prop-types';
 
class MediaOption extends Component {

  static propTypes = {
    text: PropTypes.string,
    thumbnailUrl: PropTypes.string
  };

  constructor(props) {
    super(props);
  }
 
  render() {
    return (
      <div>
        <h3>Media:</h3>
        <h4>{this.props.text}</h4>
      </div>
    );
  }
}

export default MediaOption