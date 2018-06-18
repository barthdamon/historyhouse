import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { Grid, Button, Header, Image, Dimmer, Loader } from 'semantic-ui-react';

import MobileDetect from 'mobile-detect';

import actions from '../../redux/actions';

import ExperienceSelection from './ExperienceSelection';
import HeaderView from './Header';


class Home extends Component {

	constructor(props) {
		super(props);
    this.getHomeView = this.getHomeView.bind(this);
	}

	componentDidMount() {
		this.props.getExperiences();
    this.props.resetSelectedExperience();
  }

  getHomeView()
  {
    var md = new MobileDetect(window.navigator.userAgent);
    // if (md.mobile() != null)
    // {
    //   return (<Header
    //             as='h3'
    //             >
    //             Mobile Under Construction... Please view on a desktop browser.
    //           </Header>
    //   );
    // }
    //else 
    if (this.props.availableExperiences)
    {
      var availableExperiences = this.props.availableExperiences.map((selection) => {
        let selectionKey = selection.experience_identifier;
        return <ExperienceSelection experience={selection} key={selectionKey}></ExperienceSelection>;
      });

      return <Grid celled>{availableExperiences}</Grid>;
    }
    else
    {
      return (<div></div>);
    }
  }

	render() {
    return(
      <Grid centered>
        <Grid.Row>
          <HeaderView/>
        </Grid.Row>
        <Grid.Row>
          {this.getHomeView()}
        </Grid.Row>
      </Grid>
    );
	}
}

function mapStateToProps(state) {
  return { 
    availableExperiences: state.reducer.availableExperiences,
  };
}

function mapDispatchToProps(dispatch) {
  return {
    getExperiences: () => {dispatch(actions.getExperiences())},
    resetSelectedExperience: () => {dispatch(actions.resetSelectedExperience())}
  };
}


export default connect(mapStateToProps, mapDispatchToProps)(Home);
