import React, { Component } from 'react';
import { Link } from 'react-router-dom';

class Header extends Component {
	render() {
		return (
			<div className="ui top attached menu">
			  <div className="header item">
				<Link to={`/`}>
					Remake History
				</Link>
			 </div>
			</div>
		);
	}
}

export default Header;


