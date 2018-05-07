import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import { Grid, Dimmer, Loader } from 'semantic-ui-react';

class LoadingView extends Component {

  static propTypes = {
  };

	constructor(props) {
		super(props);
	}

  render() {

	  	let windowHeight = this.props.windowDimensions.windowHeight ? this.props.windowDimensions.windowHeight : window.innerHeight;
	  	let windowWidth = this.props.windowDimensions.windowWidth ? this.props.windowDimensions.windowWidth : window.innerWidth;

		let gridStyle = {
			height:windowHeight,
			width: windowWidth,
			margin: '0px',
			zIndex: 100000,
			backgroundColor: 'white',
			position: 'absolute'
		};

		if (this.props.bLoadingViewShowing != null && !this.props.bLoadingViewShowing)
		{
			return (<div></div>);
		}
		else
		{
			return (
			   <Grid style={gridStyle}>
					<Grid.Column style={{height:windowHeight}}>
			         <Dimmer active inverted>
			           <Loader
			             inline={'centered'}
			             size={'massive'}
			             style={{marginLeft: .5 * windowWidth}}
			           >
			           </Loader>
			         </Dimmer>
					</Grid.Column>
				</Grid>
			);
		}
  }
}

function mapStateToProps(state) {
   return { 
     	windowDimensions: state.reducer.windowDimensions,
     	bLoadingViewShowing: state.reducer.bLoadingViewShowing
   };
}

function mapDispatchToProps(dispatch) {
	return {
	};
}

export default connect(mapStateToProps, mapDispatchToProps)(LoadingView);
