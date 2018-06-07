import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { bindActionCreators } from 'redux';
import actions from '../../../redux/actions';
import { Link } from 'react-router-dom';
import { Grid, Menu, Button } from 'semantic-ui-react';

class Timeline extends Component {

	static propTypes = {
		result: PropTypes.object
	};

	constructor(props) {
		super(props);
		this.url = "https://s3-us-west-1.amazonaws.com/historyhouse/audio/Maria-theresia-von-paradis-sicilienne.mp3";
    	this.audio = new Audio(this.url);
	}

	componentDidMount() 
	{
		//console.log(this.props.result);
		window.loadTimeline(this.props.result);
		//this.audio.play();
  	}

  	componentDidUpdate()
  	{
		window.loadTimeline(this.props.result);
  	}

  	componentWillUnmount() {
  		this.audio.pause();
  	}

  	// getResultHeader() {
  	// 	if (this.props.result.title.b_is_reality)
  	// 	{
  	// 		return (
  	// 			<h1>You Remember History...</h1>
  	// 		);
  	// 	}
  	// 	else
  	// 	{
  	// 		return (
  	// 			<h1>You Remade History...</h1>
  	// 		);
  	// 	}
  	// }

	render() {
		return (
			<div>
				<Menu>
				<Menu.Item>
					<Link to={`/`}>
						Remake History
					</Link>
				</Menu.Item>
			    <Menu.Item>
			      <Button primary onClick={this.props.restartExperience}>Restart</Button>
			    </Menu.Item>
			    <Menu.Item>
			      <Button icon={'sitemap'} onClick={this.props.showDecisiontree}/>
			    </Menu.Item>
			  </Menu>
				<div id='timeline-embed' style={{width: "100%", height: "600px"}}>
				</div>
			</div>
		);
	}
}

function mapStateToProps(state) {
   return {
   };
}



function mapDispatchToProps(dispatch) {
  return {
		showDecisiontree: () => {dispatch(actions.toggleDecisionTree(true))},
		restartExperience: () => {dispatch(actions.restartExperience())}
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(Timeline)

