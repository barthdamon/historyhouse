import React, { Component } from 'react';
import PropTypes from 'prop-types';
import ReactDOM from 'react-dom';
import { connect } from 'react-redux';

import Konva from "konva";
import { Stage, Layer, Rect, Line, Circle, Text, Group } from "react-konva";
import { Button, Menu, Grid, Header, Image } from "semantic-ui-react";
import Slider, { Range } from 'rc-slider';

import 'rc-slider/assets/index.css';

import actions from '../../../redux/actions';
import getNextDataForBranch from '../../../redux/reducers/branchData';

import DecisionTreeWindow from './DecisionTreeWindow';


const TREE_SPACING_UNIT_LENGTH = 100;
const BRANCH_WIDTH_MULTIPLIER = 10;
const CHOICE_NODE_RADIUS_MULTIPLIER = 10;
const TIMELINE_NODE_WIDTH_MULTIPLIER = 100;
const TIMELINE_START_OFFSET = {x: 100, y: 200};

class DecisionTree extends Component {

  static propTypes = {
  };

  constructor(props) {
    super(props);
    this.branchGraphConfigs = [];
    this.getBranchGraphData = this.getBranchGraphData.bind(this);
    this.updateBranchData = this.updateBranchData.bind(this);
    this.getEndNodeForBranch = this.getEndNodeForBranch.bind(this);
    this.branchConfigsContainsBranch = this.branchConfigsContainsBranch.bind(this);
    this.getStage = this.getStage.bind(this);
    this.getTreeMenu = this.getTreeMenu.bind(this);
    this.onSliderChange = this.onSliderChange.bind(this);
    this.onToolTipMouseOver = this.onToolTipMouseOver.bind(this);
    this.onToolTipMouseLeave = this.onToolTipMouseLeave.bind(this);
    this.getToolTipDisplay = this.getToolTipDisplay.bind(this);
    this.getPreviewContainer = this.getPreviewContainer.bind(this);
    this.onPreviewItemClicked = this.onPreviewItemClicked.bind(this);
    this.onPreviewDataSelected = this.onPreviewDataSelected.bind(this);
    this.branchIsInUserHistory = this.branchIsInUserHistory.bind(this);

    this.state = {
      "treeScale": 0.75,
      "toolTips" : [],
      "selectedPreviewData": null
    }
  }

  componentWillMount()
  {
    this.updateBranchData();
  }

  componentWillUpdate()
  {
    this.updateBranchData();
  }

  componentDidUpdate(prevProps, prevState, snapshot)
  {
    if (!prevProps.bDecisionTreeActive && this.props.bDecisionTreeActive)
    {
      this.setState({"selectedPreviewData": null});
    }
  }

  updateBranchData()
  {
    this.branchGraphConfigs = [];
    var newConfigs = [];
    this.getBranchGraphData(this.props.rootExperienceBranch, TIMELINE_START_OFFSET, -1, newConfigs);
    this.branchGraphConfigs = newConfigs;
  }

  getBranchGraphData(inBranch, inStartPoint, nextBranchIndex, inBranchConfigs)
  {
    let branchIdentifier = inBranch.branch_identifier;
    //console.log("Getting branch graph data for : ", branchIdentifier);
    var newBranchGraphConfig = {branch: inBranch, branchIdentifier: branchIdentifier};

    let scale = this.state.treeScale;
    let branchLength = inBranch.branch_length * TREE_SPACING_UNIT_LENGTH * scale;
    // TODO: history...

    // if -1 straight ahead, if 0 45 degrees up, if 1 45 degrees down...
    let yAddition = nextBranchIndex == -1 ? 0 : nextBranchIndex  == 0 ? branchLength : -1 * branchLength;
    let endPoint = {x: inStartPoint.x + branchLength, y: inStartPoint.y + yAddition};

    let bIsResultBranch = inBranch.branch_result_identifier != null;

    newBranchGraphConfig.branchDisplay = {
      // points are display in an array with x,y sequentially for each point...
      points: [inStartPoint.x, inStartPoint.y, endPoint.x, endPoint.y],
      // lineWidth: inBranch.branch_length * BRANCH_WIDTH_MULTIPLIER * scale,
      lineWidth: BRANCH_WIDTH_MULTIPLIER * scale,
      resultNodeWidth: inBranch.branch_length * CHOICE_NODE_RADIUS_MULTIPLIER * scale,
      timelineNodeWidth: inBranch.branch_length * TIMELINE_NODE_WIDTH_MULTIPLIER * scale
    };

    //var graphConfigs = this.state.branchGraphConfigs;
    inBranchConfigs.push(newBranchGraphConfig);
    //this.setState({branchGraphConfigs : graphConfigs});

    if (!bIsResultBranch)
    {
      let nextData = getNextDataForBranch(inBranch, this.props.experienceData);
      // recursively create that branches children...
      nextData.nextPotentialBranches.forEach((branch, i) => {
        if (!this.branchConfigsContainsBranch(inBranchConfigs, branch))
        {
          this.getBranchGraphData(branch, endPoint, i, inBranchConfigs);
        }
      });
    }
  }

  branchIsInUserHistory(inBranchIdentifier)
  {
    var branchInHistory = false;
    this.props.userViewingHistory.forEach(branch => {
      if (branch.branch_identifier == inBranchIdentifier)
      {
        branchInHistory = true;
      }
    });

    return branchInHistory;
  }

  branchConfigsContainsBranch(inBranchConfigs, inBranch)
  {
    var bContainsBranch = false;
    inBranchConfigs.forEach(config => {
      if (config.branch.branch_identifier == inBranch.branch_identifier)
      {
        bContainsBranch = true;
      }
    });
    return bContainsBranch;
  }

  onToolTipMouseLeave(inIdentifier)
  {
    //console.log("mouse leave");
    let toolTips = this.state.toolTips;
    var indicesToRemove = [];
    toolTips.forEach((toolTip, index) => {
      if (toolTip.identifier == inIdentifier)
      {
        indicesToRemove.push(index);
      }
    });

    indicesToRemove.forEach(index => {
      toolTips.splice(index, 1);
    });

    this.setState({toolTips: toolTips});
  }

  onToolTipMouseOver(inIdentifier, inTitle, inCenterPoint, inColor)
  {
    // console.log(JSON.stringify(e));'
    // let branchId = e.target.attrs.id;
    // let branchPoints = e.target.attrs.points;
    let newToolTip = {
      identifier: inIdentifier,
      centerPoint: inCenterPoint,
      color: inColor,
      title: inTitle
    }

    let toolTips = this.state.toolTips;
    toolTips.push(newToolTip);

    this.setState({toolTips: toolTips});
  }


  getEndNodeForBranch(inBranchGraphConfig)
  {
    if (inBranchGraphConfig.branch.choice_identifiers.length > 0)
    {
      // put a choice node
      return (
        <Circle
          x={inBranchGraphConfig.branchDisplay.points[2]}
          y={inBranchGraphConfig.branchDisplay.points[3]}
          fill={'red'}
          radius={inBranchGraphConfig.branchDisplay.resultNodeWidth}
        />
      );
    }
    else if (inBranchGraphConfig.branch.branch_result_identifier)
    {
      let displayedResultIdentifier = inBranchGraphConfig.branch.branch_result_identifier;
      let result = this.props.experienceData.results[displayedResultIdentifier];
      let nodeHeight = inBranchGraphConfig.branchDisplay.timelineNodeWidth / 2;
      // if (this.props.result != null)
      // {
      //   console.log("BRANCH RESULT:");
      //   console.log(this.props.result);
      //   console.log("BRANCH RESULT IDENTIFIER:");
      //   console.log(this.props.result.result_identifier);
      //   console.log("DISPLAYED IDENTIFIER:")
      //   console.log(displayedResultIdentifier);
      // }

      var color = 'blue';
      if (this.props.result != null && displayedResultIdentifier == this.props.result.title.result_identifier)
      {
        color = 'white';
      }
      return (
        <Rect
          x={inBranchGraphConfig.branchDisplay.points[2]}
          y={inBranchGraphConfig.branchDisplay.points[3] - (nodeHeight / 2)}
          width={inBranchGraphConfig.branchDisplay.timelineNodeWidth}
          height={nodeHeight}
          fill={color}
          onClick={() => {this.onPreviewItemClicked(result)}}
          // onMouseOver={(ref) => {this.onToolTipMouseOver(branchIdentifier, title, toolTipPoint, branchColor)}}
          // onMouseLeave={(ref) => {this.onToolTipMouseLeave(branchIdentifier)}}
        />
      );
    }
    else
    {
      // this shouldn't ever happen...
      //return ();
      //console.log("....Theres a problem with the data...");
    }
  }


  getNodesForBranch(inBranchGraphConfig)
  {
    //console.log("Getting node for branch!", inBranchGraphConfig.branch.branch_identifier);
    let isCurrentBranch = inBranchGraphConfig.branch == this.props.currentBranch;
    let bShouldShowAsCurrentBranch = isCurrentBranch && this.props.result == null;
    let branchColor = bShouldShowAsCurrentBranch ? 'white' : 'red';
    let branchIdentifier = inBranchGraphConfig.branch.branch_identifier;
    let toolTipX = (inBranchGraphConfig.branchDisplay.points[0] + inBranchGraphConfig.branchDisplay.points[2]) / 2;
    let toolTipY = (inBranchGraphConfig.branchDisplay.points[1] + inBranchGraphConfig.branchDisplay.points[3]) / 2;
    let toolTipPoint = [toolTipX, toolTipY];
    console.log("Branch history: ");
    console.log(this.props.userViewingHistory);
    let inHistory = this.branchIsInUserHistory(inBranchGraphConfig.branch.branch_identifier);
    var title = inBranchGraphConfig.branch.title;
    if (inHistory && !bShouldShowAsCurrentBranch)
    {
      title += " (Seen)";
      branchColor = 'silver';
      console.log("CONFIGURING NODE FOR SEEN!");
    }

    return (
      <Group key={inBranchGraphConfig.branch.branch_identifier}>
        <Group
          >
          <Line
            // id={inBranchGraphConfig.branch.branch_identifier}
            points={inBranchGraphConfig.branchDisplay.points}
            stroke={branchColor}
            strokeWidth={inBranchGraphConfig.branchDisplay.lineWidth}
            lineCap={'round'}
            lineJoin={'round'}
            tension={1}
            onClick={() => {this.onPreviewItemClicked(inBranchGraphConfig.branch)}}
            onMouseOver={(ref) => {this.onToolTipMouseOver(branchIdentifier, title, toolTipPoint, branchColor)}}
            onMouseLeave={(ref) => {this.onToolTipMouseLeave(branchIdentifier)}}
          />
        </Group>
        <Group>
          {this.getEndNodeForBranch(inBranchGraphConfig)}
        </Group>
      </Group>
    );
  }

  onPreviewItemClicked(inPreviewData)
  {
    // show preview data
    //console.log("Setting preview data: " + JSON.stringify(inPreviewData));
    this.setState({selectedPreviewData: inPreviewData});
  }

  getToolTipDisplay(inToolTip)
  {
    return (
      <Text
        key={inToolTip.identifier} 
        x={inToolTip.centerPoint[0]}
        y={inToolTip.centerPoint[1]}
        fontSize={24}
        fill={'black'}
        text={inToolTip.title}
      />
    );
  }

  getStage()
  {
    let branchNodes = this.branchGraphConfigs.map(config => {
      return this.getNodesForBranch(config);
    });

    let toolTips = this.state.toolTips.map(toolTip => {
      return this.getToolTipDisplay(toolTip);
    })

    const style = {overflow: 'visible'};
    const transformString = 'scale(' + this.state.treeScale + ')';
    //transform: transformString,
    const scalarStyle = { width: '100%', height:'100%'};
    //console.log("SETTING SCALAR STYLE: " + transformString);
    return (
      <div className={'treeScalar'} style={scalarStyle}>
      <Stage className={'treeWindow'} style={style} width={this.props.width} height={this.props.height} overflow='visible'>
        <Layer>
          <Group>
            <Circle
              x={TIMELINE_START_OFFSET.x}
              y={TIMELINE_START_OFFSET.y}
              fill={'white'}
              radius={30 * this.state.treeScale}
              onClick={() => {
                //console.log("start clicked");
                this.props.onBranchSelected(this.props.rootExperienceBranch);
              }}
            />
          </Group>
          <Group>
            {branchNodes}
          </Group>
          <Group>
            {toolTips}
          </Group>
        </Layer>
      </Stage>
      </div>
    );
  }

  getTreeMenu()
  {
    let sliderHeight = this.props.height / 2;
    const style = { position: 'absolute', zIndex: 1000, float: 'left', width: 20, height: sliderHeight, marginLeft: 25 };
    return (
      <div style={style}>
        <Header 
          as='h3'
          textAlign='center'
          color='blue'
        >
          Zoom
        </Header>
        <Slider vertical min={1} step={1} onChange={this.onSliderChange} defaultValue={75} style={{marginLeft: 15 }} />
      </div>
    );
  }

  onSliderChange(value)
  {
    const newValue = value / 100;
    //console.log(newValue);
    this.setState({treeScale: newValue});
  }

  onPreviewDataSelected()
  {
    if (this.state.selectedPreviewData.branch_identifier)
    {
      this.props.onBranchSelected(this.state.selectedPreviewData);
    }
    else
    {
      this.props.onResultSelected(this.state.selectedPreviewData);
    }
  }

  getPreviewContainer()
  {
    if (!this.state.selectedPreviewData)
    {
      return (<div></div>);
    }

    let selectText = this.state.selectedPreviewData.branch_identifier != null ? "Play" : "View";

    let imageStyle = {width: 'auto', height: this.props.height / 2};

    return (
      <div>
        <Grid celled style={{position: 'absolute'}}>
          <Grid.Column width={4}>
            <Grid>
              <Grid.Row>
                <Button style= {{zIndex: 10002, marginTop: '25px', marginLeft: '25px'}} onClick={()=> {this.setState({selectedPreviewData: null})}}>Back</Button>
              </Grid.Row>
            </Grid>
          </Grid.Column>
          <Grid.Column width={12}>
          </Grid.Column>
        </Grid>
        <Grid centered celled='internally' style={{zIndex: 10001, position: 'absolute', width: this.props.width, height: this.props.height *.75, backgroundColor: 'white'}}>
          <Grid.Row>
            <Image style={imageStyle} src={this.state.selectedPreviewData.preview_image}/>
          </Grid.Row>
          <Grid.Row>
            <Header 
              as='h2'
              textAlign='center'
              color='black'
            >
              {this.state.selectedPreviewData.title}
            </Header>
          </Grid.Row>
          <Grid.Row>
            <Header 
              as='h4'
              textAlign='center'
              color='black'
            >
              {this.state.selectedPreviewData.preview_description}
            </Header>
          </Grid.Row>
          <Grid.Row>
            <Grid.Column width={7}>
            </Grid.Column>
            <Grid.Column width={2}>
              <Button onClick={this.onPreviewDataSelected}>{selectText}</Button>
            </Grid.Column>
            <Grid.Column width={7}>
            </Grid.Column>
          </Grid.Row>
        </Grid>
      </div>
    );
  }

  render() {
    var diagramStyles = {
      width: '100%',
      height: '100%'
    }

    if (!this.props.bDecisionTreeActive)
    {
      return (<div></div>);
    }

// Scale this guy to the current branch x scale, then let users scroll around on their own and scale
// THE CURRENTLY PLAYING BRANCH SHOULD HAVE AN ANIMATED LINE SHOWING HOW FAR YOU ARE INTO IT
// THEN SHOW THE SAME LINE ON THE BOTTOM OF THE SCREEN with a choice node there too!

    return (
      <div style={diagramStyles}>
        {this.getPreviewContainer()}
        <Grid celled style={{position: 'absolute'}}>
          <Grid.Column width={4}>
            <Grid>
              <Grid.Row>
                <Button style= {{zIndex: 1000, marginTop: '25px', marginLeft: '25px'}}onClick={this.props.closeDecisionTree}>
                  Close
                </Button>
                <Header 
                  style= {{zIndex: 1000, marginTop: '25px', marginLeft: '25px'}}
                  as='h4'
                  textAlign='left'
                  color='blue'
                >
                  Click on a line to change your current decision, or a box to view a timeline.
                </Header>
              </Grid.Row>
              <Grid.Row>
                {this.getTreeMenu()}
              </Grid.Row>
            </Grid>
          </Grid.Column>
          <Grid.Column width={12}>
          </Grid.Column>
        </Grid>
        <DecisionTreeWindow
          zoom={this.state.treeScale}
          height={this.props.height} 
          width={this.props.width}
          startingOffset={{x: 0, y: 0}}
          children={this.getStage()}/>
      </div>
    )
  }
}

function mapStateToProps(state) {
   return { 
    height: state.reducer.windowDimensions.windowHeight,
    width: state.reducer.windowDimensions.windowWidth,
    rootExperienceBranch: state.reducer.rootExperienceBranch,
    experienceData: state.reducer.selectedExperienceData,
    currentBranch: state.reducer.currentBranch,
    bDecisionTreeActive: state.reducer.bDecisionTreeActive,
    userViewingHistory: state.reducer.userViewingHistory,
    selectedExperienceIdentifier: state.reducer.selectedExperienceIdentifier,
    selectedExperience: state.reducer.selectedExperience,
    rootExperienceBranch: state.reducer.rootExperienceBranch,
    currentAvailableChoices: state.reducer.currentAvailableChoices,
    currentAvailableMediaOptions: state.reducer.currentAvailableMediaOptions,
    currentBranch: state.reducer.currentBranch,
    experienceData: state.reducer.selectedExperienceData,
    result: state.reducer.result,
    bIsExperienceFullscreen: state.reducer.bIsExperienceFullscreen
   };
}

function mapDispatchToProps(dispatch) {
  return {
    closeDecisionTree: () => {dispatch(actions.toggleDecisionTree(false))},
    onBranchSelected: (branch) => {dispatch(actions.branchSelected(branch))},
    onResultSelected: (result) => {dispatch(actions.resultSelected(result))},
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(DecisionTree)

