import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../../redux/actions';
import { Link } from 'react-router-dom';
import { Grid, Menu, Button } from 'semantic-ui-react';

class Timeline extends Component {

	static propTypes = {
		result: PropTypes.object
	};

	constructor(props) {
		super(props);
		this.tryPlayMusic = this.tryPlayMusic.bind(this);
		this.toggleFullscreen = this.toggleFullscreen.bind(this);
	}

	componentWillUnmount() {
		if (this.audio)
		{
			this.audio.pause();
		}
	}

   tryPlayMusic()
   {
		if (this.props.result && this.props.result.title.background_music_url)
		{
			if (this.audio)
			{
				this.audio.pause();
			}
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
			      <Button primary onClick={this.props.restartExperience}>Restart</Button>
			    </Menu.Item>
			    <Menu.Item>
			      <Button icon={'sitemap'} onClick={this.props.showDecisiontree}/>
			    </Menu.Item>
			    <Menu.Item>
			      <Button icon={fullscreenIconName} onClick={this.toggleFullscreen}/>
			    </Menu.Item>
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

