import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../../redux/actions';

class BackgroundPlayer extends Component {

  static propTypes = {
    src: PropTypes.string.isRequired,
    loop: PropTypes.bool.isRequired,
    playerDelegate: PropTypes.object.isRequired,
    bBackgroundPlayerActive: PropTypes.bool.isRequired
  };

  constructor(props) {
    super(props);
  }

  componentWillUnmount() {
    if (this.audio)
    {
      this.audio.pause();
    }
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (this.props.bBackgroundPlayerActive)
    {
      this.audio = new Audio(this.props.src);
      this.audio.loop = true;
      this.audio.play();
    }
    else
    {
      if (this.audio)
      {
        this.audio.pause();
      }
    }
  }

  render() {
    return (
      <div>
      </div>
    );
  }

}

export default connect()(BackgroundPlayer)