import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player';

class PlayerWindow extends Component {

  static propTypes = {
    src: PropTypes.string.isRequired,
    loop: PropTypes.bool.isRequired,
    playerDelegate: PropTypes.object.isRequired
  };

  constructor(props) {
    super(props);
    this.setInBackground = this.setInBackground.bind(this);
  }

  setInBackground()
  {
    this.playing = false;
    this.muted = true;
    //TODO: Seek to the beginning...
  }

  render() {
    return (
      <div>
        <div className='player-wrapper'>
          <ReactPlayer
          ref={this.ref}
          className='react-player'
          width='100%'
          height='100%'
          url={this.props.src}
          playing={true}
          loop={this.props.loop}
          playbackRate={1}
          volume={1}
          muted={false}
          onReady={() => console.log('onReady')}
          onStart={() => console.log('onStart')}
          onPlay={() => console.log('onPlay')}
          onPause={() => console.log('onPause')}
          onBuffer={() => console.log('onBuffer')}
          onSeek={e => console.log('onSeek', e)}
          onEnded={() => console.log('onEnd')}
          onError={e => console.log('onError', e)}
          onProgress={(p) => console.log('onStart', p)}
          onDuration={(d) => console.log('onStart', d)}
          />
        </div>

        <table>
          <tbody>
            <tr>
              <th>Controls</th>
              <td>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

}



export default connect()(PlayerWindow)