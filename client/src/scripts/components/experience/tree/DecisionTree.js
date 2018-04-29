import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import Konva from "konva";
import { Stage, Layer, Rect, Text } from "react-konva";

import actions from '../../../redux/actions';
import getNextDataForBranch from '../../../redux/reducers/branchData';

import DecisionTreeWindow from './DecisionTreeWindow';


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

    this.x = 0;
    this.y = 0;
    this.scale = 1;

    this.getBranchGraphData = this.getBranchGraphData.bind(this);
    this.updateBranchData = this.updateBranchData.bind(this);
    this.handlePanAndZoom = this.handlePanAndZoom.bind(this);
    this.handlePanMove = this.handlePanMove.bind(this);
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
    this.branchGraphConfigs = [];
    this.getBranchGraphData(this.props.rootExperienceBranch, "master");
  }

  getBranchGraphData(inBranch, inParentIdentifier)
  {
    let branchIdentifier = inBranch.branch_identifier;
    var newBranchGraphConfig = {branch: inBranch, branchIdentifier: branchIdentifier, parentidentifier: inParentIdentifier};
    // TODO: history...
    newBranchGraphConfig.branchColor = inBranch == this.props.currentBranch ? 'blue' : 'gray';
    let bIsResultBranch = inBranch.branch_result_identifier != null;
    newBranchGraphConfig.commitConfig = {
      dotColor: bIsResultBranch ? "red" : "blue",
      dotSize: 10,
      dotStrokeWidth: 0,
      sha1: "",
      message: inBranch.title,
      // author: "Jacky <prince@dutunning.com>",
      // tag: "a-super-tag",
      onClick: commit => {
        console.log("Commit clicked!", branchIdentifier);
        this.props.onBranchSelected(inBranch);
      }
    };

    this.branchGraphConfigs.push(newBranchGraphConfig);

    if (!bIsResultBranch)
    {
      let nextData = getNextDataForBranch(inBranch, this.props.experienceData);
      // recursively create that branches children...
      nextData.nextPotentialBranches.forEach(branch => {
        this.getBranchGraphData(branch, branchIdentifier);
      });
    }
  }

  // gitGraphForBranch(inBranchGraphConfig)
  // {
  //   var parentGraph = this.gitGraphs[inBranchGraphConfig.parentidentifier];
  //   let childGraph = parentGraph.branch(inBranchGraphConfig.branchIdentifier);
  //   this.gitGraphs[inBranchGraphConfig.branchIdentifier] = childGraph;
  //   childGraph.commit(inBranchGraphConfig.commitConfig);
  // }

    handlePanAndZoom(x, y, scale) {
      console.log("handling pan and zoom");
      this.x = x;
      this.y = y;
      this.scale = scale;
    }

    handlePanMove(x, y) {
      console.log("handling pan move");
      this.x = x;
      this.y = y;
    }


  render() {
    //let template = this.getGraphTemplate();
    var diagramStyles = {
      width: '100%',
      height: '100%'
    }

    var width = '500px';
    var height = '500px';

    console.log("RERENDERING DECISION TREE");
    return (
      <div style={diagramStyles} height={'500px'} width={'500px'}>
        <DecisionTreeWindow 
          startingOffset={{x: 0, y: 0}}
          children={() => {
            console.log("Getting children");
            return (
              // <h1>Pannable thing</h1>
              <Stage width={window.innerWidth} height={window.innerHeight}>
                <Layer>
                  <Text text="Try click on rect" />
                    <Rect
                      x={20}
                      y={20}
                      width={50}
                      height={50}
                      fill={'red'}
                      shadowBlur={5}
                    />
                </Layer>
              </Stage>
            );
          }}/>
      </div>
    )
  }
}





export default connect()(DecisionTree)