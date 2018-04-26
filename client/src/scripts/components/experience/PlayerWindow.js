import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player';

class PlayerWindow extends Component {

  static propTypes = {
    branchIdentifier: PropTypes.string.isRequired,
    src: PropTypes.string.isRequired,
    loop: PropTypes.bool.isRequired,
    playerDelegate: PropTypes.object.isRequired,
    bIsPrimaryPlayer: PropTypes.bool.isRequired,
    onPrimaryProgress: PropTypes.func.isRequired,
    onPrimaryDuration: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.setInBackground = this.setInBackground.bind(this);
    this.setInForeground = this.setInForeground.bind(this);
  }

  setInBackground()
  {
    this.playing = false;
    this.muted = true;
    //TODO: Seek to the beginning...
  }

  setInForeground()
  {
    this.playing = true;
    this.muted = false;
    //TODO: Seek to the beginning...
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (this.props.bIsPrimaryPlayer && this.player.getInternalPlayer())
    {
      this.player.getInternalPlayer().setCurrentTime(0);
    }
  }

  onProgress(p)
  {
    if (this.props.bIsPrimaryPlayer)
    {
      this.props.onPrimaryProgress(p.playedSeconds);
    }
  }

  onDuration(inDuration)
  {
    if (this.props.bIsPrimaryPlayer)
    {
      this.props.onPrimaryDuration(inDuration);
    }
  }

  ref = player => {
    this.player = player
  }

  render() {

    var visibility = this.props.bIsPrimaryPlayer ? 'visible' : 'hidden';
    var playerStyle = {
      position: 'absolute',
      // color: 'white',
      // backgroundImage: 'url(' + imgUrl + ')',
      // WebkitTransition: 'all', // note the capital 'W' here
      // msTransition: 'all' // 'ms' is the only lowercase vendor prefix
      visibility: visibility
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
          className='react-player'
          controls={false}
          width='500px'
          height='300px'
          url={this.props.src}
          playing={true}
          loop={this.props.loop}
          playbackRate={1}
          //plays inline = false means it will try to go fullscreen...
          playsinline={!this.props.bIsPrimaryPlayer}
          volume={1}
         // muted={!this.props.bIsPrimaryPlayer}
          muted={true}
          onReady={() => console.log('onReady')}
          onStart={() => console.log('onStart')}
          onPlay={() => console.log('onPlay')}
          onPause={() => console.log('onPause')}
          onBuffer={() => console.log('onBuffer')}
          onSeek={e => console.log('onSeek', e)}
          onEnded={() => console.log('onEnd')}
          onError={e => console.log('onError', e)}
          onProgress={this.onProgress.bind(this)}
          onDuration={this.onDuration.bind(this)}
          />
        </div>
      </div>
    );

    //TODO: pause immediately if not the primary player...
  }

}

      /*  <div className='player-wrapper' style={playerStyle}>
          <iframe 
            ref={this.ref}
            src={this.props.src}
            width="500" 
            height="281" 
            frameborder="0" 
            webkitallowfullscreen={true} 
            mozallowfullscreen={true} 
            allowfullscreen={true}
          />
        </div> */



export default connect()(PlayerWindow)