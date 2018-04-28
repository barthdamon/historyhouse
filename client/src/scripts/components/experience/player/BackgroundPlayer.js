import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../../redux/actions';

import ReactPlayer from 'react-player';

class PlayerWindow extends Component {

  static propTypes = {
    src: PropTypes.string.isRequired,
    loop: PropTypes.bool.isRequired,
    playerDelegate: PropTypes.object.isRequired,
    bBackgroundPlayerActive: PropTypes.bool.isRequired
  };

  constructor(props) {
    super(props);
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (this.props.bBackgroundPlayerActive && this.player.getInternalPlayer())
    {
      this.player.getInternalPlayer().setCurrentTime(0);
    }
  }

  ref = player => {
    this.player = player
  }

  render() {
    var playerStyle = {
      position: 'absolute',
      visibility: 'hidden'
    };

    return (
      <div>
        <div className='player-wrapper' style={playerStyle}>
          <ReactPlayer
          ref={this.ref}
          config={{
            vimeo: {
              playerVars: { 
                showinfo: 1 
              }
            }
          }}
          className='react-background-player'
          controls={false}
          width='0px'
          height='0px'
          url={this.props.src}
          playing={true}
          loop={this.props.loop}
          playbackRate={1}
          playsinline={true}
          volume={1}
          muted={!this.props.bBackgroundPlayerActive}
          />
        </div>
      </div>
    );
  }

}


export default connect()(PlayerWindow)