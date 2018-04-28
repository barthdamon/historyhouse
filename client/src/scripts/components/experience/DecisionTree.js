import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import getNextDataForBranch from '../../redux/reducers/branchData';
import ReactGitGraph from 'react-gitgraph';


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
  }

  componentWillMount()
  {
    this.branchGraphConfigs = [];
    this.getBranchGraphData(this.props.rootExperienceBranch, "master");
    // each branch has branch data, branch color, and a commit on it.... (essentially a branch representation)
    // branch color depends on whether done, in progress, or not done
    // commit color depends on whether result or not... (maybe they are white, outlined by branch color)

    // set up the gitgraph logic here....
    // then in initialize graph go through and pull the info for the commits.
    // this is so we have the branches template.... Fucking should have a color option on there.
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

    return myTemplateConfig;
  }

  render() {

    let template = this.getGraphTemplate();
    console.log("RERENDERING DECISION TREE");
    return (
      <div>
         <ReactGitGraph
          initializeGraph={this.initializeGraph}
          ref={(gitgraph)=>{this.gitgraph=gitgraph}}
          options={{
                template: template,
                reverseArrow: false,
                orientation: "horizontal",
                mode: "compact"}}    />
      </div>
    )
  }
}


export default connect()(DecisionTree)