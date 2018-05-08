import React, { Component } from 'react';
import PropTypes from 'prop-types';


// have zoom in/out button
// when move around change the windows position looking into it's children.

class DecisionTreeWindow extends Component {

  static propTypes = {
    children: PropTypes.object.isRequired,
    startingOffset: PropTypes.object,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
    zoom: PropTypes.number.isRequired
  };

  constructor(props) {
    super(props);
    this.state = {
      offsetX: this.props.startingOffset.x,
      offsetY: this.props.startingOffset.y,
      lastDragX: 0,
      lastDragY: 0,
      dragging: false
    };

    this.onMouseDown = this.onMouseDown.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);
  }

  onMouseUp(event)
  {
    //console.log('MOUSE UP');
    this.setState({dragging: false});
  }

  onMouseLeave(event)
  {
    //console.log('MOUSE LEAVE');
    this.setState({dragging: false});
  }

  onMouseDown(event)
  {
    //console.log('MOUSE DOWN');
    this.setState({dragging: true});
    this.setState({lastDragX: event.screenX, lastDragY: event.screenY});
  }

  onMouseMove(event)
  {
    if (this.state.dragging)
    {
      // calculate the offset relativeto start screen position
      // want to add to the current offset by the new offset change?
      let offsetChangeX = event.screenX - this.state.lastDragX;
      let offsetChangeY = event.screenY - this.state.lastDragY;

      let newOffsetX = this.state.offsetX + offsetChangeX;
      let newOffsetY = this.state.offsetY + offsetChangeY;

      this.setState({
        offsetX: newOffsetX,
        offsetY: newOffsetY,      
        lastDragX: event.screenX,
        lastDragY: event.screenY
      });

      // this.forceUpdate();
    }
    // move the child div's offset position.
    // child div needs to be relative.
    // if we have one child div then the rest will move with it.
    
    
  }

  render() {
    //console.log("RE-Rendering");

    const containerDivStyle = {
      position: 'absolute',
      overflow: 'hidden',
      background: 'black',
      height: this.props.height,
      width: this.props.width
    }

    const childContainerStyle = {
      position: 'absolute',
      height: this.props.height,
      width: this.props.width,
      overflow: 'visible',
      backgroundColor: 'gray',
      marginLeft: this.state.offsetX,
      marginTop: this.state.offsetY
    }

    return (
      <div 
        style={containerDivStyle} 
        onMouseDown={this.onMouseDown} 
        onMouseMove={this.onMouseMove} 
        onMouseUp={this.onMouseUp} 
        onMouseLeave={this.onMouseLeave}
      >
        <div style={childContainerStyle}>
          {this.props.children}
        </div>
      </div>
    );

  }

}


export default DecisionTreeWindow
