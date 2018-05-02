import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Button, Header, Image, Modal } from 'semantic-ui-react';
import actions from '../../redux/actions';

import ReactPlayer from 'react-player'

class MediaOption extends Component {

  static propTypes = {
    mediaOption: PropTypes.object.isRequired,
    mediaOptionSelected: PropTypes.func.isRequired,
    onModalFinished: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.onOptionClicked = this.onOptionClicked.bind(this);
  }

  onOptionClicked()
  {
    this.props.mediaOptionSelected(this.props.mediaOption);
  }

  render() {
    return (
      <Modal 
        size={'fullscreen'}
        trigger={<Button>{this.props.mediaOption.title}</Button>}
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