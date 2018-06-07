import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../../redux/actions';

import ReactPlayer from 'react-player';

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
    bIsExperiencePaused: PropTypes.bool.isRequired
  };

  constructor(props) {
    super(props);
    this.getShouldPlay.bind(this);
  }

  componentWillMount()
  {
    this.sourceToShow = this.props.src;
  }

  componentDidMount()
  {
    // HACK to prevent black death!
    if (this.skippedSourceUpdate)
    {
      this.skippedSourceUpdate = false;
      this.sourceToShow = this.props.src;
      this.forceUpdate();
    }
    // end black death hack

    // if (this.player && this.player.getInternalPlayer())
    // {
    //   console.log("FORCE PLAY");
    //   this.player.getInternalPlayer().play();
    // }
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (prevProps.bBackgroundPlayerActive 
        || this.props.bBackgroundPlayerActive 
        || prevProps.bIsExperiencePaused 
        || this.props.bIsExperiencePaused
        || prevProps.playerWidth !== this.props.playerWidth
        )
    {
      return;
    }

    // HACK to prevent black death!
    if (prevProps.bIsPrimaryPlayer && !this.props.bIsPrimaryPlayer)
    {
      this.skippedSourceUpdate = true;
    }
    else
    {
      this.sourceToShow = this.props.src;
    }
    // end black death hack

    if (this.props.bIsPrimaryPlayer && !prevProps.bIsPrimaryPlayer && this.player.getInternalPlayer())
    {
      console.log("New Primary Player: " + this.props.branchIdentifier);
      this.player.getInternalPlayer().setCurrentTime(0);
    }
  }

  onProgress(p)
  {
    if (this.props.bIsPrimaryPlayer)
    {
      // if (p.playedSeconds < 40)
      // {
      //   console.log("speeidng things up!");
      //   this.player.getInternalPlayer().setCurrentTime(41);
      // }
      this.props.onPrimaryProgress(p.playedSeconds);
      if (this.player.getInternalPlayer() && this.getShouldPlay())
      {
        this.player.getInternalPlayer().play();
      }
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
    if (this.props.bIsPrimaryPlayer)
    {
      this.props.onPrimaryFinished();
    }
  }

  getShouldPlay()
  {
    const shouldPlay = !this.props.bIsExperiencePaused && !this.props.bBackgroundPlayerActive;
    //console.log("Should Play" + shouldPlay);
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

    return (
      <div className='player-wrapper' style={playerStyle}>
        <ReactPlayer
        ref={this.ref}
        config={{
          vimeo: {
            playerVars: { 
              showinfo: 0,
              background: true
            }
          }
        }}
        className='react-player'
        controls={false}
        width={widthString}
        height={heightString}
        url={this.sourceToShow}
        playing={this.getShouldPlay()}
        loop={this.props.loop}
        playbackRate={1}
        //plays inline = false means it will try to go fullscreen...
        //playsinline={!this.props.bIsPrimaryPlayer}
        volume={1}
       // muted={(!this.props.bIsPrimaryPlayer || this.props.bBackgroundPlayerActive)}
        muted={true}
        // onReady={() => console.log('onReady')}
        // onStart={() => console.log('onStart')}
        // onPlay={() => console.log('onPlay')}
        // onPause={() => console.log('onPause')}
        // onBuffer={() => console.log('onBuffer')}
        // onSeek={e => console.log('onSeek', e)}
        onEnded={this.onFinished.bind(this)}
 //       onError={e => console.log('onError', e)}
        onProgress={this.onProgress.bind(this)}
        onDuration={this.onDuration.bind(this)}
        />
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