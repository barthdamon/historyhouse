import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Document, Page } from 'react-pdf';
 
class MediaOption extends Component {

  static propTypes = {
    pdfSource: PropTypes.string,
    audioSource: PropTypes.string,
    pageNumber: PropTypes.number
  };

  constructor(props) {
    super(props);
  }
 
  render() {
    const { pageNumber, numPages } = this.state;
 
    return (
      <div>
        <Document
          file={this.props.pdfSource}
          onLoadSuccess={this.onDocumentLoad}
        >
          <Page pageNumber={pageNumber} />
        </Document>
        <p>Page {pageNumber} of {numPages}</p>
      </div>
    );
  }
}

export default MediaOption