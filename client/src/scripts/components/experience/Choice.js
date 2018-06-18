import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import { Grid } from 'semantic-ui-react';
import CircularProgressBar from '../generic/CircularProgressBar';

import ReactPlayer from 'react-player'

class Choice extends Component {

  static propTypes = {
    choice: PropTypes.object.isRequired,
    choiceSelected: PropTypes.func.isRequired,
    timeElapsed: PropTypes.number.isRequired,
    choiceHeight: PropTypes.number.isRequired,
    primaryDuration: PropTypes.number
  };

  constructor(props) {
    super(props);
    this.onChoiceClicked = this.onChoiceClicked.bind(this);
  }

  componentWillUnmount() {
    if (this.audio)
    {
      this.audio.pause();
    }
  }

  componentWillMount()
  {
    this.audio = new Audio("https://s3-us-west-1.amazonaws.com/historyhouse/audio/experience/to-the-point.mp3");
    this.audio.volume = 0.75;
    this.audio.loop = false;
    this.audio.play();
  }

  onChoiceClicked()
  {
//    console.log("Choice");
    this.props.choiceSelected(this.props.choice);
  }

  render() {
    let columnStyle = {
      padding: '0px'
    }
    // let progressHeight = 15;
    // let remainingHeight = this.props.choiceHeight - progressHeight;
    // let titleHeight = this.props.choiceHeight * 0.4;
    var availableTime = this.props.choice.available_timeframe;
    if (this.props.choice.available_timeframe < 0)
    {
      availableTime = this.props.primaryDuration - this.props.choice.time_to_present;
    }

    let timePast =  this.props.timeElapsed - this.props.choice.time_to_present;
    let timeToShow = Math.round( availableTime - timePast );
    let timeRemainingPercentage = (timeToShow / availableTime) * 100;

    return (
       <Grid celled style={{height:this.props.choiceHeight, margin: '0px', cursor:'pointer'}} onClick={this.onChoiceClicked}>
        <Grid.Row style={{height:this.props.choiceHeight}}>
          <Grid.Column width={2} style={columnStyle}>
          </Grid.Column>
          <Grid.Column width={12} style={columnStyle}>
            <CircularProgressBar
              styles={{
                textTitle: { fontSize: '14px', fill: 'teal' },
                text: { fontSize: '14px', fill: 'teal' }   
              }}
              textTitle={this.props.choice.title}
              percentage={timeRemainingPercentage}
              textForPercentage={pct =>
                `${timeToShow}`
              }
            />
          </Grid.Column>
          <Grid.Column width={2} style={columnStyle}>
          </Grid.Column>
        </Grid.Row>
      </Grid>
    )
  }
}

export default connect()(Choice)