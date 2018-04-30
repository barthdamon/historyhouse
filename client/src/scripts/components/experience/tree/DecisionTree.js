import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import Konva from "konva";
import { Stage, Layer, Rect, Line, Circle, Text, Group } from "react-konva";

import actions from '../../../redux/actions';
import getNextDataForBranch from '../../../redux/reducers/branchData';

import DecisionTreeWindow from './DecisionTreeWindow';


const TREE_SPACING_UNIT_LENGTH = 100;
const BRANCH_WIDTH_MULTIPLIER = 10;
const CHOICE_NODE_RADIUS_MULTIPLIER = 100;
const TIMELINE_NODE_WIDTH_MULTIPLIER = 100;

class DecisionTree extends Component {

  static propTypes = {
    rootExperienceBranch: PropTypes.object,
    experienceData: PropTypes.object,
    currentBranch: PropTypes.object,
    userHistory: PropTypes.object,
    onBranchSelected: PropTypes.func.isRequired
  };

  constructor(props) {
    super(props);
    this.state = {
      branchGraphConfigs: []
    }
    this.getBranchGraphData = this.getBranchGraphData.bind(this);
    this.updateBranchData = this.updateBranchData.bind(this);
    this.getEndNodeForBranch = this.getEndNodeForBranch.bind(this);
    this.getStage = this.getStage.bind(this);
  }

  componentWillMount()
  {
    this.updateBranchData();
  }

  componentWillUpdate()
  {
    this.updateBranchData();
  }

  updateBranchData()
  {
    this.setState({branchGraphConfigs: []});
    this.getBranchGraphData(this.props.rootExperienceBranch, {x: 100, y: 300}, -1);
  }



  // Build root node (start), then the first branch.

  // Build branch, get the choices for the branch and build nodes for them.

  // Then build the choices branches and so on...

  getBranchGraphData(inBranch, inStartPoint, nextBranchIndex)
  {
    let branchIdentifier = inBranch.branch_identifier;
    var newBranchGraphConfig = {branch: inBranch, branchIdentifier: branchIdentifier};
    let branchLength = inBranch.branch_length * TREE_SPACING_UNIT_LENGTH;
    // TODO: history...

    // if -1 straight ahead, if 0 45 degrees up, if 1 45 degrees down...
    let yAddition = nextBranchIndex == -1 ? 0 : nextBranchIndex  == 0 ? branchLength : -1 * branchLength;
    let endPoint = {x: inStartPoint.x + branchLength, y: inStartPoint.y + yAddition};

    let bIsResultBranch = inBranch.branch_result_identifier != null;

    newBranchGraphConfig.branchDisplay = {
      // points are display in an array with x,y sequentially for each point...
      points: [inStartPoint.x, inStartPoint.y, endPoint.x, endPoint.y],
      lineWidth: inBranch.branch_length * BRANCH_WIDTH_MULTIPLIER,
      resultNodeWidth: inBranch.branch_length * CHOICE_NODE_RADIUS_MULTIPLIER,
      timelineNodeWidth: inBranch.branch_length * TIMELINE_NODE_WIDTH_MULTIPLIER
    };

    var graphConfigs = this.state.branchGraphConfigs;
    graphConfigs.push(newBranchGraphConfig);
    this.setState({branchGraphConfigs : graphConfigs});

    if (!bIsResultBranch)
    {
      let nextData = getNextDataForBranch(inBranch, this.props.experienceData);
      // recursively create that branches children...
      nextData.nextPotentialBranches.forEach((branch, i) => {
        this.getBranchGraphData(branch, endPoint, i);
      });
    }
  }

  // render a start node before starting the first branch

  getEndNodeForBranch(inBranchGraphConfig)
  {
    if (inBranchGraphConfig.branch.choice_identifiers.length > 0)
    {
      // put a choice node
      return (
        <Circle
          x={inBranchGraphConfig.branchDisplay.points[2]}
          y={inBranchGraphConfig.branchDisplay.points[3]}
          fill={'green'}
          radius={50}
        />
      );
    }
    else if (inBranchGraphConfig.branch.branch_result_identifier)
    {
      // put a result node - probably need to load results on with the branches then?
      //return ();
    }
    else
    {
      // this shouldn't ever happen...
      //return ();
    }
  }

  getNodesForBranch(inBranchGraphConfig)
  {
    // render a line and then if it has choice identifiers a choice node at the end point
    console.log("Getting node for branch!" + inBranchGraphConfig.branchDisplay.points);
    let branchColor = inBranchGraphConfig.branch == this.props.currentBranch ? 'red' : 'green';
    return (
      <Group key={inBranchGraphConfig.branch.branch_identifier}>
        <Group>
          <Line
            points={inBranchGraphConfig.branchDisplay.points}
            stroke={'red'}
            strokeWidth={10}
            lineCap={'round'}
            lineJoin={'round'}
            tension={1}
          />
        </Group>
        <Group>
          {this.getEndNodeForBranch(inBranchGraphConfig)}
        </Group>
      </Group>
    );
  }

  getStage()
  {
    let branchNodes = this.state.branchGraphConfigs.map(config => {
      return this.getNodesForBranch(config);
    });

    return (
      <Stage width={window.innerWidth} height={window.innerHeight} overflow='visible'>
        <Layer>
          <Group>
            <Circle
              x={100}
              y={300}
              fill={'blue'}
              radius={10}
            />
          </Group>
          <Group>
            {branchNodes}
          </Group>
        </Layer>
      </Stage>
    );
  }


  render() {
    //let template = this.getGraphTemplate();
    var diagramStyles = {
      width: '100%',
      height: '100%'
    }

// Scale this guy to the current branch x scale, then let users scroll around on their own and scale
// THE CURRENTLY PLAYING BRANCH SHOULD HAVE AN ANIMATED LINE SHOWING HOW FAR YOU ARE INTO IT
// THEN SHOW THE SAME LINE ON THE BOTTOM OF THE SCREEN with a choice node there too!

    var width = '500px';
    var height = '500px';

    return (
      <div style={diagramStyles} height={'500px'} width={'500px'}>
        <DecisionTreeWindow 
          startingOffset={{x: 0, y: 0}}
          children={this.getStage()}/>
      </div>
    )
  }
}

 /*                 <Line
                    points={[5, -20, 150, 23]}
                    stroke={"red"}
                    strokeWidth={15}
                    lineCap={"round"}
                    lineJoin={"round"}
                    tension={1}
                  />*/



export default connect()(DecisionTree)