import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Img from 'react-image';

import { Grid, Button, Header, Image } from 'semantic-ui-react';
 
class MediaDisplay extends Component {

  static propTypes = {
    selectedMediaOption: PropTypes.object,
    upcomingMediaOption: PropTypes.object,
    onModalFinished: PropTypes.func.isRequired,
    playerWidth: PropTypes.number.isRequired,
    playerHeight: PropTypes.number.isRequired
  };

  constructor(props) {
    super(props);
    this.closeModal = this.closeModal.bind(this);
  }

  closeModal() {
    // call done 
    this.props.onModalFinished();
  }

  ref = mediaModal => {
    this.mediaModal = mediaModal;
  }

  render() {
    //const { pageNumber, numPages } = this.state;
    //<p>Page {pageNumber} of {numPages}</p>
    //<Page pageNumber={pageNumber} />
    let zIndex = this.props.selectedMediaOption != null ? 1001 : 1;
    let visibility = this.props.selectedMediaOption != null ? 'visible' : 'hidden';
    let displayStyle = {
      'visibility': visibility,
      'zIndex': zIndex,
      'height': this.props.playerHeight,
      'width': this.props.playerWidth,
      'position': 'absolute',
      'backgroundColor' : 'gray'
    }

    var imgStyle = {
      'width' : 'auto',
      'height' : this.props.playerHeight
    }

    let buttonStyle = {
      display: 'inline-block',
      float: 'left',
      zIndex: '10',
      position: 'absolute'
    }

    var mediaUrl = this.props.upcomingMediaOption != null ? this.props.upcomingMediaOption.media_url : null;
    if (this.props.selectedMediaOption != null)
    {
      mediaUrl = this.props.selectedMediaOption.media_url;
    }

    if (mediaUrl != null)
    {
      return (
        <div style={displayStyle}>
          <Button style={buttonStyle} onClick={this.closeModal}>Done</Button>
          <div className="ui centered grid">
            <div className="row column">
              <Image style={imgStyle} src={mediaUrl}/>
            </div>
          </div>
        </div>
      );
    }
    else
    {
      return <div></div>
    }

  }
}

              // <Document
              // //   file={"http://localhost:3000/aws/" + this.props.selectedMediaOption.pdf_url}
              //   file={this.props.selectedMediaOption.media_url}
              //   onLoadSuccess={this.onPDFLoad.bind(this)}
              // >
              // </Document>

export default MediaDisplay