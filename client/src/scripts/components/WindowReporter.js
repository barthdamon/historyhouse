import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../redux/actions';
import PropTypes from 'prop-types';

class WindowReporter extends Component {

	constructor(props) {
		super(props);
    this.updateDimensions = this.updateDimensions.bind(this);
	}


  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (prevProps.bIsExperienceFullscreen && !this.props.bIsExperienceFullscreen)
    {
      this.updateDimensions();
    }
  }

  updateDimensions() {
    let width = window.innerWidth;
    let height = window.innerHeight;

    //let widthMultiplier = this.props.bIsExperienceFullscreen ? 1 : width < 991 ? 1 : 0.872;
    let playerWidth = width;

    // maintaining 16x9 if not fullscreen
    let playerHeight = this.props.bIsExperienceFullscreen ? height : playerWidth * .5625;

    this.props.setWindowDimensions({
      playerWidth: playerWidth, 
      playerHeight: playerHeight, 
      windowWidth: width, 
      windowHeight: height
    });
  }

  componentWillMount()
  {
    this.updateDimensions();
  }

  componentDidMount() 
  {
    window.addEventListener("resize", this.updateDimensions);
  }

  componentWillUnmount()
  {
    window.removeEventListener("resize", this.updateDimensions);
  }

	render() {
		return (<div></div>);
	}

}

function mapStateToProps(state) {
   return {
    bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen
   };
}

function mapDispatchToProps(dispatch) {
  return {
    setWindowDimensions: (inDimensions) => {dispatch(actions.setWindowDimensions(inDimensions))}
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(WindowReporter);


