import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../../redux/actions';

import ReactPlayer from 'react-player';

class PlayerWindow extends Component {

  static propTypes = {
    branchIdentifier: PropTypes.string.isRequired,
    src: PropTypes.string.isRequired,
    loop: PropTypes.bool.isRequired,
    playerDelegate: PropTypes.object.isRequired,
    bIsPrimaryPlayer: PropTypes.bool.isRequired,
    onPrimaryProgress: PropTypes.func.isRequired,
    onPrimaryDuration: PropTypes.func.isRequired,
    onPrimaryFinished: PropTypes.func.isRequired,
    bBackgroundPlayerActive: PropTypes.bool.isRequired
  };

  constructor(props) {
    super(props);
    this.updateDimensions = this.updateDimensions.bind(this);
  }

  updateDimensions() {
    let width = window.innerWidth;
    let height = window.innerHeight;
    console.log("WINDOW WIDTH: " + width);
    this.setState({width: width, height: height});
  }

  componentWillMount() 
  {
    this.updateDimensions();
  }

  componentDidMount() 
  {
    window.addEventListener("resize", this.updateDimensions);
  }

  componentWillUnmount()
  {
    window.removeEventListener("resize", this.updateDimensions);
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (prevProps.bBackgroundPlayerActive || this.props.bBackgroundPlayerActive)
    {
      return;
    }

    if (this.props.bIsPrimaryPlayer && this.player.getInternalPlayer())
    {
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

  ref = player => {
    this.player = player;
  }

  render() {

    var visibility = this.props.bIsPrimaryPlayer ? 'visible' : 'hidden';
    var playerStyle = {
      position: 'absolute',
      visibility: visibility
    };

    // going for 16x9
    let containerWidth = this.state.width * 0.5;
    let containerHeight = containerWidth * .5625;
    let widthString = containerWidth + 'px';
    let heightString = containerHeight + 'px';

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
          width={widthString}
          height={heightString}
          url={this.props.src}
          playing={!this.props.bBackgroundPlayerActive}
          loop={this.props.loop}
          playbackRate={1}
          //plays inline = false means it will try to go fullscreen...
          playsinline={!this.props.bIsPrimaryPlayer}
          volume={1}
         // muted={(!this.props.bIsPrimaryPlayer || this.props.bBackgroundPlayerActive)}
          muted={true}
          onReady={() => console.log('onReady')}
          onStart={() => console.log('onStart')}
          onPlay={() => console.log('onPlay')}
          onPause={() => console.log('onPause')}
          onBuffer={() => console.log('onBuffer')}
          onSeek={e => console.log('onSeek', e)}
          onEnded={this.onFinished.bind(this)}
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