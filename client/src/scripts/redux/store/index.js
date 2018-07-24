import { applyMiddleware, compose, createStore } from 'redux';
import reducer from '../reducers';
import logger from 'redux-logger';
import thunkMiddleware from 'redux-thunk';
import ReduxQuerySync from 'redux-query-sync'
import throttle from 'lodash/throttle';

import { loadState, saveState } from './localStorage';
import getNextDataForBranch from '../reducers/branchData';

let finalCreateStore = compose(
	applyMiddleware(
		thunkMiddleware,
		logger
	),
	window.devToolsExtension ? window.devToolsExtension() : f => f
)(createStore);

// const storeEnhancer = ReduxQuerySync.enhancer({
//    params: {
// 		exp: {
// 			selector: state => state.selectedExperienceIdentifier,
// 			action: value => ({type: 'EXPERIENCE_SELECTED', selectedExperienceIdentifier: value})
// 		}
//    },
//    initialTruth: 'location',
//    // Use replaceState so the browser's back/forward button will skip over these page changes.
//    replaceState: true,
// });

export default function configureStore(initialState = {}) {
	let persistedState = { reducer: loadState() };
	let storeInitialState = persistedState.reducer === null ? initialState : persistedState;
	let finalStore = finalCreateStore(reducer, storeInitialState);
	finalStore.subscribe(throttle(() => {
		let state = finalStore.getState().reducer;
		if (state.selectedExperience && state.selectedExperienceData)
		{
			let currentBranch = state.selectedExperienceData.branches[state.selectedExperience.starting_branch_identifier];
			let nextDataForBranch = getNextDataForBranch(currentBranch, state.selectedExperienceData);
			//console.log("SAVING STATE");
			saveState({
				primaryVideoProgressPercentage: 0,
      		primaryVideoElapsed: 0,
      		bIsExperiencePaused: false,
      		bDecisionTreeActive: false,
      		result: null,
      		currentAvailableChoices: [],
				currentAvailableMediaOptions: [],
				userViewingHistory: [],
				selectedExperience: state.selectedExperience,
				selectedExperienceData: state.selectedExperienceData,
		      rootExperienceBranch: state.rootExperienceBranch,
	      	currentBranch: state.currentBranch,
	      	currentChoices: nextDataForBranch.currentChoices,
	      	currentMediaOptions: nextDataForBranch.currentMediaOptions,
	      	nextPotentialBranches: nextDataForBranch.nextPotentialBranches
			})
		}
	}, 1000));

	return finalStore;
}

