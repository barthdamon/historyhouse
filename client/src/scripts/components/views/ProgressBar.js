import React from 'react';
import PropTypes from 'prop-types';

class Progress extends React.Component {

  static propTypes = {
    completed: ((props, propName) => {
      if (typeof props[propName] !== 'number')
        return Progress.throwError('Invalid Props: "completed" should ∈ ℝ ');
      if( props[propName] < 0 || props[propName] > 100) {
        return Progress.throwError('Invalid Props: "completed" should be between 0 and 100' );
      }
    }),
    color: PropTypes.string,
    containerColor: PropTypes.string,
    animation: PropTypes.number,
    handleClick: PropTypes.func.isRequired,
    height: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number
    ])
  }

  static defaultProps = {
    completed: 0,
    color: 'green',
    containerColor: 'gray',
    animation: 200,
    height: 10
  }

  static throwError() {
    return new Error(...arguments);
  }

  render () {
    const {color, containerColor, completed, animation, height, className, children, ...rest} = this.props;
    const style = {
      backgroundColor: color,
      width: completed + '%',
      transition: `width ${animation}ms`,
      height: height
    };

    const containerStyle = {
      backgroundColor: containerColor
    }

    return (
      <div className={className || "progressbar-container"} style={containerStyle} onClick={this.props.handleClick} {...rest}>
        <div className="progressbar-progress" style={style}>{children}</div>
      </div>
    );
  }
}

export default Progress;