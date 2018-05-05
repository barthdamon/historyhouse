import React, { Component } from 'react';
import PropTypes from 'prop-types';
//import { Document } from 'react-pdf/dist/entry.webpack';
import Img from 'react-image';

import Modal from 'react-modal';

const customStyles = {
  content : {
    top                   : '50%',
    left                  : '50%',
    right                 : 'auto',
    bottom                : 'auto',
    marginRight           : '-50%',
    transform             : 'translate(-50%, -50%)'
  },
  width: '500px',
  height:'300px',
  zIndex: '2147483647'
};

 
class MediaDisplay extends Component {

  static propTypes = {
    selectedMediaOption: PropTypes.object,
    onModalFinished: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    Modal.setAppElement(document.getElementById('rmh-player-container'));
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
    var imgStyle = {
      'width' : '100px',
      'height' : '100px'
    }

    if (this.props.selectedMediaOption)
    {
      return (
        <div>
          <Modal
            ref={this.ref}
            isOpen={this.props.selectedMediaOption != null}
            // onAfterOpen={this.afterOpenModal}
            onRequestClose={this.closeModal}
            style={customStyles}
            contentLabel={this.props.selectedMediaOption.title}
            >
            <button onClick={this.closeModal}>Close</button>
            <div>
              <Img style={imgStyle} src={this.props.selectedMediaOption.media_url}/>
            </div>
          </Modal>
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