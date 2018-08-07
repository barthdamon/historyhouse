import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';

import RMHPlayer from './player/RMHPlayer';

import { Grid, Label, Progress, Button, Icon, Menu, Image } from 'semantic-ui-react';

import Choice from './Choice';
import MediaOption from './MediaOption';
import MediaDisplay from './MediaDisplay';
import ExperienceControls from '../views/controls/ExperienceControls';


/* This contains the player, 
and interfaces with choices, media, ect to pull together a complete experience
*/

class ExperienceManager extends Component {

	static propTypes = {
  	};

	constructor(props) {
		super(props);
		this.onUpdate = this.props.onUpdate.bind(this);
		this.onDurationAcquired = this.props.onDurationAcquired.bind(this);
		this.onFinished = this.props.onFinished.bind(this);
		this.getAvailableChoices.bind(this);
		this.getAvailableMediaOption.bind(this);
		this.getUpcomingMediaOption = this.getUpcomingMediaOption.bind(this);
	}

	choiceSelected(inChoice)
	{
		// do this when a new choice is selected and call the action on the store...
		console.log("CHOICE SELECTED!" + inChoice.choice_identifier);
		//this.primaryPlayer.
		this.props.choiceSelected(inChoice);
	}

	onMediaOptionSelected(inMediaOption)
	{
		// do this when a new choice is selected and call the action on the store...
		console.log("MEDIA OPTION SELECTED!" + inMediaOption.media_option_identifier);
		this.props.onMediaOptionSelected(inMediaOption);
	}

	componentDidMount()
	{
		//this.updateCurrentBranchData();
	}

	getAvailableMediaOption(inAvailableMediaOptions)
	{
		// UNCOMMENT FOR IRL
		if (this.props.bIsExperiencePaused)
		{
			return <div></div>
		}

		// Right now only one option display available... Too much having multiple media options...
		if (inAvailableMediaOptions.length > 0)
		{
			let option = inAvailableMediaOptions[0];
			return (
				<MediaOption 
	  				mediaOption={option}
					selectedMediaOption={this.props.selectedMediaOption}
	  				timeElapsed={this.props.primaryVideoElapsed}
	  				primaryDuration={this.props.primaryVideoDuration}
	  				optionHeight={this.props.windowDimensions.playerHeight * .3}
	  				onMediaOptionSelected={this.onMediaOptionSelected.bind(this)}
	  				// onModalFinished={this.props.mediaDisplayFinished.bind(this)}
	  			/>
			);
		}
	}

	getUpcomingMediaOption()
	{
		var upcomingOption = null;
		let filteredOptions = this.props.currentMediaOptions.filter(option => {
			return option.time_to_present > this.props.primaryVideoElapsed + 3;
		});

		let sortedOptions = filteredOptions.sort((optionOne, optionTwo) => {
			return optionOne.time_to_present > optionTwo.time_to_present;
		});

		if (sortedOptions.length > 0) {
			upcomingOption = sortedOptions[0];
		}

		return upcomingOption;
	}

	getAvailableChoices(inAvailableChoices)
	{
		// UNCOMMENT FOR IRL
		if (this.props.selectedMediaOption || this.props.bIsExperiencePaused)
	   {
	   	return <div></div>
	   }

	   let numberOfChoices = inAvailableChoices.length;
		var choices = inAvailableChoices.map(choice => {
			// console.log("Mapping available choices");
	     	return (
	     		<Grid.Column 
	     			width={16 / numberOfChoices}
	     			key={choice.choice_identifier}
	     			style={{padding:'0px'}}
	     		>
	     			<Choice 
		     			timeElapsed={this.props.primaryVideoElapsed} 
		     			primaryDuration={this.props.primaryVideoDuration}
		     			choiceHeight= {this.props.windowDimensions.playerHeight * .3} 
		     			choice={choice} 
		     			choiceSelected={this.choiceSelected.bind(this)}
	     			/>
	     		</Grid.Column>
	     	);
	   });

	   return (
	   	<Grid celled style={{margin: '0px'}}>
	   		<Grid.Row>
	   			{choices}
	   		</Grid.Row>
	   	</Grid>
	   );
	}

	// Need a choice handler and a media option handler....
	render() {

		var playerDivStyle = {
			'zIndex': '2'
		}

		let optionColumnStyle = {
			padding: '0px',
			zIndex: '1000'
		}

		//let browserCSS = this.props.bIsExperienceFullscreen ? "" : "fourteen wide computer";
		let playerCSS = "column centered sixteen wide tablet ";/* + browserCSS;*/

		var overlayVisibility = this.props.bIsExperiencePaused ? 'visible' : 'hidden';
		/// todo: loading functionality...
		// if (this.props.primaryVideoElapsed === 0)
		// {
		// 	overlayVisibility = 'visible';
		// }

		var spacer = this.props.windowDimensions.playerWidth < 991 ? 0.4 : 0.5;
		if (this.props.windowDimensions.playerWidth < 500)
		{
			spacer = 0.3;
		}

		spacer *= this.props.windowDimensions.playerHeight;

		return (
			<div 
				id="rmh-player-container" 
				className="ui centered grid"
			>
				<div 
					className={playerCSS}
				>
					<MediaDisplay 
						selectedMediaOption={this.props.selectedMediaOption} 
						upcomingMediaOption={this.getUpcomingMediaOption()}
						onModalFinished={this.props.mediaDisplayFinished}
						playerHeight={this.props.windowDimensions.playerHeight}
						playerWidth={this.props.windowDimensions.playerWidth}
					/>
					<div style={playerDivStyle}>
						<RMHPlayer          
							ref = {player => {
							if (player)
							{
							   this.primaryPlayer = player;
							}}}
							skipToTime={this.props.skipToTime}
							playerHeight={this.props.windowDimensions.playerHeight}
							playerWidth={this.props.windowDimensions.playerWidth}
							currentBranch={this.props.currentBranch}
							onUpdate={this.onUpdate}
							onDuration={this.onDurationAcquired}
							onFinished={this.onFinished}
							bIsExperiencePaused={this.props.bIsExperiencePaused}
							nextPotentialBranches={this.props.nextPotentialBranches}
							selectedMediaOption={this.props.selectedMediaOption}
							bIsRootBranch={this.props.currentBranch.branch_identifier == this.props.experience.starting_branch_identifier}
						/>
					</div>
					<Grid 
						celled='internally'
						style={{
							margin: '0px', 
							zIndex: 5, 
							height: this.props.windowDimensions.playerHeight, 
							position: 'absolute', 
							backgroundColor: 'gray',
							visibility: overlayVisibility
						}}>
						<Grid.Column width={16} style={{height: this.props.windowDimensions.playerHeight}}>
							<Grid.Row centered>
								<Image src={this.props.currentBranch.preview_image} style={{height: this.props.windowDimensions.playerHeight * .75}} centered />
							</Grid.Row>
						</Grid.Column>
					</Grid>
					<Grid celled style={{height: spacer, margin: '0px'}}>
						<Grid.Column width={16} style={{height: this.props.windowDimensions.playerHeight * .5}}>
						</Grid.Column>
					</Grid>
					<Grid celled>
				   	<Grid.Row style={{height:this.props.windowDimensions.playerHeight * .3 , margin: '0px'}}>
					    	<Grid.Column width={4}>
					    	</Grid.Column>
					    	<Grid.Column width={8} style={optionColumnStyle}>
					    		<div>
									{this.getAvailableChoices(this.props.currentAvailableChoices)}
								</div>
								<div>
									{this.getAvailableMediaOption(this.props.currentAvailableMediaOptions)}
								</div>
					    	</Grid.Column>
					    	<Grid.Column width={4} style={optionColumnStyle}>
					    		<div>
								</div>
					    	</Grid.Column>
					   </Grid.Row>
					</Grid>
					<ExperienceControls/>
				</div>
			</div>
	   );
	}
}

function mapStateToProps(state) {
   return { 
   	windowDimensions: state.reducer.windowDimensions,
     	experience: state.reducer.selectedExperience,
   	experienceData: state.reducer.selectedExperienceData,
   	rootExperienceBranch: state.reducer.rootExperienceBranch,
   	currentBranch: state.reducer.currentBranch,
   	currentAvailableChoices: state.reducer.currentAvailableChoices,
   	currentAvailableMediaOptions: state.reducer.currentAvailableMediaOptions,
   	currentMediaOptions: state.reducer.currentMediaOptions,
   	nextPotentialBranches: state.reducer.nextPotentialBranches,
   	selectedMediaOption: state.reducer.selectedMediaOption,
   	bIsExperiencePaused: state.reducer.bIsExperiencePaused,
   	primaryVideoElapsed: state.reducer.primaryVideoElapsed,
   	primaryVideoDuration: state.reducer.primaryVideoDuration,
   	bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen,
   	skipToTime: state.reducer.skipToTime
   	// Props that logic in reducer decides:
   };
}

function mapDispatchToProps(dispatch) {
	return {
		onUpdate: (elapsed) => {dispatch(actions.onPrimaryVideoUpdate(elapsed))},
		onDurationAcquired: (duration) => {dispatch(actions.onPrimaryVideoDurationAcquired(duration))},
		choiceSelected: (choice) => {dispatch(actions.choiceSelected(choice))},
		onMediaOptionSelected: (mediaOption) => {dispatch(actions.mediaOptionSelected(mediaOption))},
		mediaDisplayFinished: () => {dispatch(actions.mediaDisplayFinished())},
		onFinished: () => {dispatch(actions.onPrimaryVideoFinish())},
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceManager);
