import React, { Component } from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import actions from '../../redux/actions';
import PropTypes from 'prop-types';

import Timeline from '../experience/result/Timeline';
import ExperienceManager from '../experience/ExperienceManager';

import DecisionTree from '../experience/tree/DecisionTree';

class ExperienceView extends Component {

  // static propTypes = {
  //   selectedExperienceIdentifier: PropTypes.string,
  //   selectedExperience: PropTypes.object,
  //   experienceData: PropTypes.object,
  //   result: PropTypes.object
  // };

	constructor(props) {
		super(props);
		this.RenderForStage = this.RenderForStage.bind(this);
    this.getDecisionTree = this.getDecisionTree.bind(this);
    this.getExperienceView = this.getExperienceView.bind(this);
	}

  componentDidMount() {
    const identifier = this.props.selectedExperienceIdentifier;
    // if (identifier)
    // {
    //   this.props.experienceSelected(identifier);
    // }
  }

  getDecisionTree()
  {
    return (
      <div className= "decisionTreeContainer">
        <DecisionTree
          experienceData={this.props.experienceData} 
          rootExperienceBranch={this.props.rootExperienceBranch}
          currentBranch={this.props.currentBranch}
          userHistory={{}}
          onBranchSelected={this.props.branchSelected.bind(this)}
          onResultSelected={this.props.resultSelected.bind(this)}
        />
      </div>
    )
  }

  getExperienceView()
  {
    if (this.props.result)
    {
      //TODO: might want this to be it's own route to switch around with...
      // Also might want to have "you remade history" be, "you remember history" if you get it right...
      return (
        <div className="ui centered grid">
          <div className={"column timelineContainer"}>
            <Timeline result={this.props.result}></Timeline>
          </div>
        </div>
      );
    }
    else
    {
      return (
        <div className="ui centered grid">
          <div className="column centered sixteen wide tablet fourteen wide computer">
            <ExperienceManager></ExperienceManager>
          </div>
        </div>
      );
    }
  }
          //{this.getDecisionTree()}
	RenderForStage() {

		if (this.props.experienceData) {
      return (
        <div>
          {this.getExperienceView()}
        </div>
      );
		}
    else
    {
      return (
        <div className="ui centered grid">
          <div className="column centered">
            <div className="ui segment">
              <h2 className="ui center aligned header">
                Loading Experience...
              </h2>
            </div>
          </div>
        </div>
      );
    }
	}

	render() {
		return (
			<div>
				<this.RenderForStage />
			</div>
		);
	}
}


function mapStateToProps(state) {
   return { 
    selectedExperienceIdentifier: state.reducer.selectedExperienceIdentifier,
    selectedExperience: state.reducer.selectedExperience,
    rootExperienceBranch: state.reducer.rootExperienceBranch,
    currentBranch: state.reducer.currentBranch,
    experienceData: state.reducer.selectedExperienceData,
    result: state.reducer.result
   };
}

function mapDispatchToProps(dispatch) {
  return {
    branchSelected: (branch) => {dispatch(actions.branchSelected(branch))},
    resultSelected: (result, branch) => {dispatch(actions.resultSelected(result, branch))},
    experienceSelected: (identifier) => {dispatch(actions.loadExperience(identifier))}
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(ExperienceView);