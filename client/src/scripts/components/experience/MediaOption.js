import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Grid, Progress, Button, Header, Image, Modal } from 'semantic-ui-react';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player'

class MediaOption extends Component {

  static propTypes = {
    mediaOption: PropTypes.object.isRequired,
    mediaOptionSelected: PropTypes.func.isRequired,
    onModalFinished: PropTypes.func.isRequired,
    timeElapsed: PropTypes.number.isRequired,
    optionHeight: PropTypes.number.isRequired
  };

  constructor(props) {
    super(props);
    this.onOptionClicked = this.onOptionClicked.bind(this);
  }

  onOptionClicked()
  {
    this.props.mediaOptionSelected(this.props.mediaOption);
  }

  // getTimeRemainingForMediaOption()
  // {
  //   return 50;
  // }

  render() {

    let columnStyle = {
      padding: '0px'
    }

    let progressHeight = 15;
    let remainingHeight = this.props.optionHeight - progressHeight;
    let imageHeight = remainingHeight * 0.6;
    let titleHeight = this.props.optionHeight * 0.4;

    let progressVisibile = !this.props.mediaOption.lingers;

    let availableTime = Math.round( this.props.mediaOption.available_timeframe);
    let timePast = Math.round( this.props.timeElapsed - this.props.mediaOption.time_to_present );
    let timeToShow = availableTime - timePast;
    // time_to_present: 15,
    // available_timeframe: -1,
    // lingers: true

    return (
      <Modal 
        size={'fullscreen'}
        trigger={
          <Grid celled style={{height:this.props.optionHeight, cursor:'pointer'}}>

            <Grid.Row style={{height:progressHeight}}>
              <Grid.Column width={2} style={columnStyle}>
              </Grid.Column>
              <Grid.Column width={12} style={columnStyle}>
                <Progress
                  size={'small'}
                  value={timeToShow}
                  total={availableTime}
                  progress='value'
                  style={{padding: '0px', visibility: progressVisibile}}
                />
              </Grid.Column>
              <Grid.Column width={2} style={columnStyle}>
              </Grid.Column>
            </Grid.Row>

            <Grid.Row style={{height:imageHeight, marginTop:'3px'}}>
              <Grid.Column width={2} style={columnStyle}>
              </Grid.Column>
              <Grid.Column width={12} style={columnStyle}>
                <Image src={this.props.mediaOption.preview_image_url} style={{height:imageHeight}} centered/>
              </Grid.Column>
              <Grid.Column width={2} style={columnStyle}>
              </Grid.Column>
            </Grid.Row>

            <Grid.Row style={{height:titleHeight, marginTop:'3px'}}>
              <Grid.Column width={2} style={columnStyle}>
              </Grid.Column>
              <Grid.Column width={12} style={columnStyle}>
                <Header 
                  as='h4'
                  textAlign='center'
                >
                  {this.props.mediaOption.title}
                </Header>
              </Grid.Column>
              <Grid.Column width={2} style={columnStyle}>
              </Grid.Column>
            </Grid.Row>

          </Grid>
        }
        onClose={this.props.onModalFinished.bind(this)}
        onOpen={this.onOptionClicked}
        closeIcon
      >
        <Modal.Header>{this.props.mediaOption.title}</Modal.Header>
        <Modal.Content image>
          <Image wrapped size='large' src={this.props.mediaOption.media_url} />
        </Modal.Content>
      </Modal>
    );
  }
}

export default connect()(MediaOption)