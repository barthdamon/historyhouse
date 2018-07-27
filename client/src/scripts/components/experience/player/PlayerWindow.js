import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../../redux/actions';

import ReactPlayer from 'react-player/lib/players/Vimeo';

class PlayerWindow extends Component {

  static propTypes = {
    playerHeight: PropTypes.number.isRequired,
    playerWidth: PropTypes.number.isRequired,
    branchIdentifier: PropTypes.string.isRequired,
    src: PropTypes.string.isRequired,
    loop: PropTypes.bool.isRequired,
    playerDelegate: PropTypes.object.isRequired,
    bIsPrimaryPlayer: PropTypes.bool.isRequired,
    onPrimaryProgress: PropTypes.func.isRequired,
    onPrimaryDuration: PropTypes.func.isRequired,
    onPrimaryFinished: PropTypes.func.isRequired,
    bBackgroundPlayerActive: PropTypes.bool.isRequired,
    bIsExperiencePaused: PropTypes.bool.isRequired,
    skipToTime: PropTypes.number
  };

  constructor(props) {
    super(props);
    this.getShouldPlay.bind(this);
  }

  shouldComponentUpdate(nextProps, nextState) {
    // Black death hack
    // if (this.props.bIsPrimaryPlayer && !nextProps.bIsPrimaryPlayer)
    // {
    //   return false;
    // }
    // End black death hack

    return true;
  }

  componentWillUpdate(nextProps, nextState)
  {
    if (!this.props.bIsPrimaryPlayer && nextProps.bIsPrimaryPlayer)
    {
      this.player.getInternalPlayer().pause();
      this.player.getInternalPlayer().setCurrentTime(0);
    }
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (this.props.bIsPrimaryPlayer && prevProps.skipToTime == null && this.props.skipToTime)
    {
      this.player.getInternalPlayer().setCurrentTime(this.props.skipToTime);
    }

    if (!this.getShouldPlay())
    {
      if (this.player.getInternalPlayer())
      {
        this.player.getInternalPlayer().pause();
        //console.log("Component update but shouldnt play, pausing");
      }
    }
    else if (this.props.bIsPrimaryPlayer && this.player.getInternalPlayer())
    {
      this.player.getInternalPlayer().play();
      //console.log("Trying to play paused player");
    }

    if (!prevProps.bIsPrimaryPlayer && this.props.bIsPrimaryPlayer)
    {
      // this.player.getInternalPlayer().setCurrentTime(0);
      this.onDuration(this.player.getDuration());
    }
  }

  onProgress(p)
  {
    if (this.props.bIsPrimaryPlayer)
    {
      this.player.getInternalPlayer().loop = false;
      if (!this.getShouldPlay())
      {
        this.player.getInternalPlayer().pause();
        //console.log("PROGRESS but shouldnt play, pausing");
      }
      else
      {
        this.player.getInternalPlayer().play();
      }
      this.props.onPrimaryProgress(p.playedSeconds);

      let remaining = this.player.getDuration() - p.playedSeconds;
      console.log("Remaining: " + remaining);
      if (remaining <= 0.75 && remaining >= 0 && this.getShouldPlay())
      {
        this.props.onPrimaryFinished();
      }
    }
    else
    {
      this.player.getInternalPlayer().setCurrentTime(0);
    }
  }

  onDuration(inDuration)
  {
    if (this.props.bIsPrimaryPlayer)
    {
      this.props.onPrimaryDuration(inDuration);
    }
  }

  onFinished()
  {
    console.log("ON FINISHED");
    if (this.props.bIsPrimaryPlayer)
    {
      console.log("CALLING ON FINISHED");
      this.props.onPrimaryFinished();
    }
  }

  onPaused()
  {
    //console.log('PAUSED');
    if (this.props.bIsPrimaryPlayer && this.getShouldPlay())
    {
      //this.player.getInternalPlayer().play();
    }
  }

  getShouldPlay()
  {
    const shouldPlay = !this.props.bIsExperiencePaused && !this.props.bBackgroundPlayerActive;
    if (this.props.bIsPrimaryPlayer)
    {
      //console.log("Should Play" + shouldPlay);
    }
    return shouldPlay;
  }

  ref = player => {
    this.player = player;
  }

// black death occurs when source changes before players swap...
  render() {

    var visibility = this.props.bIsPrimaryPlayer ? 'visible' : 'hidden';
    var zIndex = this.props.bIsPrimaryPlayer ? 2 : 1;
    var playerStyle = {
      position: 'absolute',
      visibility: visibility,
      margin: '0 auto',
     // zIndex: zIndex
    };

    let widthString = this.props.playerWidth + 'px';
    let heightString = this.props.playerHeight + 'px';

    //let source = this.props.src

    return (
      <div className='player-wrapper' style={playerStyle}>
        <ReactPlayer
        ref={this.ref}
        vimeoConfig={{
          playerOptions: {
            autoplay: 0,
            autopause: 0,
            background: 1,
            muted: 0,
            loop: 0
          }
        }}
        className='react-player'
        controls={false}
        width={widthString}
        height={heightString}
        url={this.props.src}
        playing={this.getShouldPlay()}
        loop={false}
        playbackRate={1}
        progressInterval={250}
        //plays inline = false means it will try to go fullscreen...
        playsinline={true}
        volume={1}
        muted={(!this.props.bIsPrimaryPlayer || !this.getShouldPlay())}
        onReady={() => console.log('onReady')}
        onStart={() => console.log('onStart')}
        onPlay={() => console.log('onPlay')}
        onPause={this.onPaused.bind(this)}
        onBuffer={() => console.log('onBuffer')}
        // onSeek={this.onPlayerSeek.bind(this)}
        //onEnded={this.onFinished.bind(this)}
 //       onError={e => console.log('onError', e)}
        onProgress={this.onProgress.bind(this)}
        onDuration={this.onDuration.bind(this)}
        />
      </div>
    );

    //TODO: pause immediately if not the primary player...
  }

}

export default connect()(PlayerWindow)