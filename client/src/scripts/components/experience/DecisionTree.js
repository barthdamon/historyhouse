import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import actions from '../../redux/actions';

import getNextDataForBranch from '../../redux/reducers/branchData';
import GitGraph from 'react-gitgraph';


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
    this.onChangeGraph = this.onChangeGraph.bind(this);
    this.gitGraphForBranch = this.gitGraphForBranch.bind(this);
  }

  initializeGraph(gitgraph){
    this.gitGraphs = {};
    // start with the root experience branch and propogate it's children with git graph for parent...
    // in that function for every child if it has potential next branches propogate their children recursively
    // if ithas branch_result_identifier format it differently?
    // Need the get next potential branch data function here too...
    console.log("root expeirence branch: " + this.props.rootExperienceBranch.branch_identifier);
    console.log("HAVE EXPERIENCE DATA? : " + this.props.experiecneData);
    let master = gitgraph.branch("master");
    this.gitGraphs["master"] = master;
    this.gitGraphForBranch(this.props.rootExperienceBranch, "master");

    // gitgraph.commit("testing1").commit("testing2").commit("testing3");         // 3 commits upon HEAD
    // let develop = gitgraph.branch("develop");    // New branch from HEAD
    // let myfeature = develop.branch("myfeature"); // New branch from develop
    // let hotfix = gitgraph.branch({
    //     parentBranch: develop,
    //     name: "hotfix",
    //     column: 1             // which column index it should be displayed in
    // });
    // gitgraph.commit().commit().commit();
    // master.commit().commit().commit();
    // Start at root branch of experience data.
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
//      sha1: "666",
      message: inBranch.title,
      // author: "Jacky <prince@dutunning.com>",
      // tag: "a-super-tag",
      onClick: commit => {
        console.log("Commit clicked!", branchIdentifier);
        this.onBranchSelected(inBranch);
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

  onChangeGraph(){
    this.gitgraph.getGitGraph().commit();
  }

  render() {
    return (
      <div>
         <GitGraph
          initializeGraph={this.initializeGraph}
          ref={(gitgraph)=>{this.gitgraph=gitgraph}}
          options={{
                template: "metro",
                reverseArrow: false,
                orientation: "horizontal",
                mode: "compact"}}    />
          <button onClick={this.onChangeGraph}>Change</button>
      </div>
    )
  }
}


export default connect()(DecisionTree)