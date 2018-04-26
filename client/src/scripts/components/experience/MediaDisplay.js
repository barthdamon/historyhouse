import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Document, Page } from 'react-pdf';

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
  zIndex: '2147483647'
};

 
class MediaOption extends Component {

  static propTypes = {
    selectedMediaOption: PropTypes.object,
    onModalFinished: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    Modal.setAppElement(document.getElementById('rmh-player-container'));
  }

  afterOpenModal() {
    // references are now sync'd and can be accessed.
    // this.subtitle.style.color = '#f00';
  }

  closeModal() {
    // call done 
    this.props.onModalFinished();
  }

  onPDFLoad() {

  }
 
  render() {
    //const { pageNumber, numPages } = this.state;
    //<p>Page {pageNumber} of {numPages}</p>
    //<Page pageNumber={pageNumber} />
    if (this.props.selectedMediaOption)
    {
      return (
        <div>
          <Modal
            isOpen={this.props.selectedMediaOption != null}
            // onAfterOpen={this.afterOpenModal}
            onRequestClose={this.closeModal.bind(this)}
            style={customStyles}
            contentLabel={this.props.selectedMediaOption.title}
            >
            <button onClick={this.closeModal.bind(this)}>Close</button>
            <div>
              <Document
                file={this.props.selectedMediaOption.media_url}
                onLoadSuccess={this.onPDFLoad.bind(this)}
              >
              </Document>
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

export default MediaOption