import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../../redux/actions';
import { Link } from 'react-router-dom';
import { Grid, Menu, Button, Modal, Icon } from 'semantic-ui-react';

import ReactPlayer from 'react-player/lib/players/Vimeo';

class Timeline extends Component {

	static propTypes = {
		result: PropTypes.object
	};

	constructor(props) {
		super(props);
		this.tryPlayMusic = this.tryPlayMusic.bind(this);
		this.toggleFullscreen = this.toggleFullscreen.bind(this);
		this.getViewNarrationMenuItem = this.getViewNarrationMenuItem.bind(this);
		this.pauseAudio = this.pauseAudio.bind(this);
	}

	componentWillUnmount() {
		this.pauseAudio();
	}

	pauseAudio()
	{
		if (this.audio)
		{
			this.audio.pause();
		}
	}

   tryPlayMusic()
   {
		if (this.props.result && this.props.result.title.background_music_url)
		{
			this.pauseAudio();
			// console.log("Playing background music: " + this.props.background_music_url);
			this.audio = new Audio(this.props.result.title.background_music_url);
			this.audio.volume = 0.5;
			this.audio.loop = true;
			this.audio.play();
		}
   }

	componentDidMount() 
	{

		//console.log(this.props.result);
		window.loadTimeline(this.props.result);
		this.tryPlayMusic();
		//this.audio.play();
  	}

  	componentDidUpdate()
  	{
		window.loadTimeline(this.props.result);
		this.tryPlayMusic();
  	}

  	toggleFullscreen()
	{
		this.props.onFullScreenChange(!this.props.bIsExperienceFullscreen);
	}

	ref = player => {
   	this.player = player;
  	}

	getViewNarrationMenuItem()
	{
		if (this.props.result.title.video_narration_url != null)		
		{
			return (
				<Menu.Item>
			      <Modal closeIcon trigger={<Button onClick={this.pauseAudio}><Icon name={'play'}/>Video Narration</Button>}>
				    <Modal.Header>Narration</Modal.Header>
				    <Modal.Content image>
						<ReactPlayer
				        ref={this.ref}
				        vimeoConfig={{
				          // playerOptions: {
				          //   autoplay: 0,
				          //   autopause: 0,
				          //   background: 1,
				          //   muted: 0,
				          //   loop: 0
				          // }
				        }}
				        className='react-player'
				        controls={true}
				        // width={100}
				        // height={heightString}
				        url={this.props.result.title.video_narration_url}
				        playing={true}
				        loop={false}
				        playbackRate={1}
				        progressInterval={1000}
				        playsinline={true}
				        volume={1}
				        muted={false}
				       />
				    </Modal.Content>
				  </Modal>
			   </Menu.Item>
			);
		}
		else
		{
			return (<div></div>);
		}
	}

	render() {

		let fullscreenIconName = this.props.bIsExperienceFullscreen ? 'compress' : 'expand';

		return (
			<div>
				<Menu>
				<Menu.Item>
					<Link to={`/`}>
						Remake History
					</Link>
				</Menu.Item>
				<Menu.Item>
			      <Button primary onClick={this.props.showDecisiontree}>
			      	<Icon name={'sitemap'} />
			      	Make More Decisions!
			      </Button>
			    </Menu.Item>
			    <Menu.Item>
			      <Button onClick={this.props.restartExperience}>Restart</Button>
			    </Menu.Item>
			    <Menu.Item>
			      <Button icon={fullscreenIconName} onClick={this.toggleFullscreen}/>
			    </Menu.Item>
			    {this.getViewNarrationMenuItem()}
			  </Menu>
				<div id='timeline-embed' style={{width: "100%", height: "600px"}}>
				</div>
			</div>
		);
	}
}

function mapStateToProps(state) {
   return {
   	bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen
   };
}



function mapDispatchToProps(dispatch) {
	return {
		showDecisiontree: () => {dispatch(actions.toggleDecisionTree(true))},
		onFullScreenChange: (isFull) => {dispatch(actions.toggleExperienceFullScreen(isFull))},
		restartExperience: () => {dispatch(actions.restartExperience())}
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(Timeline)

