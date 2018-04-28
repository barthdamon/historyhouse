import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import getNextDataForBranch from '../../redux/reducers/branchData';
//import ReactGitGraph from 'react-gitgraph';
import * as SRD from "storm-react-diagrams";

require("storm-react-diagrams/dist/style.min.css");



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
    this.initializeGraph = this.initializeGraph.bind(this);
    this.gitGraphForBranch = this.gitGraphForBranch.bind(this);
    this.getGraphTemplate = this.getGraphTemplate.bind(this);
    this.getBranchGraphData = this.getBranchGraphData.bind(this);
    this.updateBranchData = this.updateBranchData.bind(this);
    this.stormEngine = this.stormEngine.bind(this);
  }

  componentWillMount()
  {
    this.updateBranchData();
    this.stormEngine();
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

  initializeGraph(gitgraph){
    this.gitGraphs = {};
    let master = gitgraph.branch("master");
    let initialCommit = master.commit({
      dotColor: "gray",
      dotSize: 5,
      message: "Start",
      // author: "Jacky <prince@dutunning.com>",
      // tag: "a-super-tag",
      onClick: commit => {
        console.log("Restart experience clicked", this.props.rootExperienceBranch);
        this.props.onBranchSelected(this.props.rootExperienceBranch);
      }
    });

    this.gitGraphs["master"] = master;

    this.branchGraphConfigs.forEach(branchGraphConfig => {
      this.gitGraphForBranch(branchGraphConfig);
    });
  };

  gitGraphForBranch(inBranchGraphConfig)
  {
    var parentGraph = this.gitGraphs[inBranchGraphConfig.parentidentifier];
    let childGraph = parentGraph.branch(inBranchGraphConfig.branchIdentifier);
    this.gitGraphs[inBranchGraphConfig.branchIdentifier] = childGraph;
    childGraph.commit(inBranchGraphConfig.commitConfig);
  }

  getGraphTemplate()
  {
    let colors = this.branchGraphConfigs.map(branchConfig => {
      return branchConfig.branchColor;
    });

    var myTemplateConfig = {
      colors: colors, // branches colors, 1 per column
      branch: {
        lineWidth: 8,
        spacingX: 50,
        showLabel: false,                  // display branch names on graph
      },
      commit: {
        spacingY: -80,
        dot: {
          size: 12
        },
        message: {
          displayAuthor: true,
          displayBranch: false,
          displayHash: false,
          font: "normal 12pt Arial"
        },
        shouldDisplayTooltipsInCompactMode: false, // default = true
        tooltipHTMLFormatter: function ( commit ) {
          return commit.message;
        }
      }
    };
    console.log("have colors: ", colors);
    return myTemplateConfig;
  }

  stormEngine()
  {
    this.engine = new SRD.DiagramEngine();
    this.engine.installDefaultFactories();

    // 2) setup the diagram model
    var model = new SRD.DiagramModel();

    // 3) create a default node
    var node1 = new SRD.DefaultNodeModel("Node 1", "rgb(0,192,255)");
    let port1 = node1.addOutPort("Out");
    node1.setPosition(100, 100);

    // 4) create another default node
    var node2 = new SRD.DefaultNodeModel("Node 2", "rgb(192,255,0)");
    let port2 = node2.addInPort("In");
    node2.setPosition(400, 100);

    // 5) link the ports
    let link1 = port1.link(port2);

    // 6) add the models to the root graph
    model.addAll(node1, node2, link1);

    // 7) load model into engine
    this.engine.setDiagramModel(model);
  }


  render() {
    //let template = this.getGraphTemplate();
    var diagramStyles = {
      width: '500px',
      height: '500px'
    }

    console.log("RERENDERING DECISION TREE");
    return (
      <div>
        <SRD.DiagramWidget className="srd-demo-canvas" style={diagramStyles} diagramEngine={this.engine}/>
      </div>
    )
  }
}

         // <ReactGitGraph
         //  initializeGraph={this.initializeGraph}
         //  ref={(gitgraph)=>{this.gitgraph=gitgraph}}
         //  options={{
         //        template: template,
         //        reverseArrow: false,
         //        orientation: "horizontal",
         //        mode: "compact"}}    />


export default connect()(DecisionTree)