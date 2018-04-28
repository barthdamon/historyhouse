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
  }

  initializeGraph(gitgraph){
    this.gitGraphs = {};
    console.log("root expeirence branch: " + this.props.rootExperienceBranch.branch_identifier);
    console.log("HAVE EXPERIENCE DATA? : " + this.props.experiecneData);
    let master = gitgraph.branch("master");
    this.gitGraphs["master"] = master;
    this.gitGraphForBranch(this.props.rootExperienceBranch, "master");
  };

  gitGraphForBranch(inBranch, inParentIdentifier)
  {
    let branchIdentifier = inBranch.branch_identifier;
    var parentGraph = this.gitGraphs[inParentIdentifier];
    let childGraph = parentGraph.branch(branchIdentifier);
    this.gitGraphs[branchIdentifier] = childGraph;

    let bIsResultBranch = inBranch.branch_result_identifier != null;

    childGraph.commit({
      dotColor: bIsResultBranch ? "red" : "blue",
      dotSize: 10,
      dotStrokeWidth: 10,
      sha1: "",
      message: inBranch.title,
      // author: "Jacky <prince@dutunning.com>",
      // tag: "a-super-tag",
      onClick: commit => {
        console.log("Commit clicked!", branchIdentifier);
        this.props.onBranchSelected(inBranch);
      }
    });

    if (!bIsResultBranch)
    {
      let nextData = getNextDataForBranch(inBranch, this.props.experienceData);
      // recursively create that branches children...
      nextData.nextPotentialBranches.forEach(branch => {
        this.gitGraphForBranch(branch, branchIdentifier);
      });
    }
  }

  render() {

    var myTemplateConfig = {
      colors: [ "#F00", "#0F0", "#00F" ], // branches colors, 1 per column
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

    return (
      <div>
         <ReactGitGraph
          initializeGraph={this.initializeGraph}
          ref={(gitgraph)=>{this.gitgraph=gitgraph}}
          options={{
                template: myTemplateConfig,
                reverseArrow: false,
                orientation: "horizontal",
                mode: "compact"}}    />
      </div>
    )
  }
}


export default connect()(DecisionTree)