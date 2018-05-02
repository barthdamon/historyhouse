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
    choiceHeight: PropTypes.number.isRequired
  };

  constructor(props) {
    super(props);
    this.onChoiceClicked = this.onChoiceClicked.bind(this);
  }

  onChoiceClicked()
  {
    this.props.choiceSelected(this.props.choice);
  }

  render() {
    let columnStyle = {
      padding: '0px'
    }

    // let progressHeight = 15;
    // let remainingHeight = this.props.choiceHeight - progressHeight;
    // let titleHeight = this.props.choiceHeight * 0.4;

    //let progressVisibile = !this.props.mediaOption.lingers;

    let availableTime = Math.round( this.props.choice.available_timeframe);
    let timePast = Math.round( this.props.timeElapsed - this.props.choice.time_to_present );
    let timeToShow = availableTime - timePast;

    return (
       <Grid celled style={{height:this.props.optionHeight, cursor:'pointer'}}>
        <Grid.Row style={{height:'100%'}}>
          <Grid.Column width={2} style={columnStyle}>
          </Grid.Column>
          <Grid.Column width={12} style={columnStyle}>
            <CircularProgressBar
              percentage={50}
              textForPercentage={pct => `Option One' + {<br />} + '${pct}%`}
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