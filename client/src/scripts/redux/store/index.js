import { applyMiddleware, compose, createStore } from 'redux';
import reducer from '../reducers';
import logger from 'redux-logger';
import thunkMiddleware from 'redux-thunk';
import ReduxQuerySync from 'redux-query-sync'

let finalCreateStore = compose(
	applyMiddleware(
		thunkMiddleware,
//		logger
	),
	window.devToolsExtension ? window.devToolsExtension() : f => f
)(createStore);

const storeEnhancer = ReduxQuerySync.enhancer({
   params: {
		exp: {
			selector: state => state.selectedExperienceIdentifier,
			action: value => ({type: 'EXPERIENCE_SELECTED', selectedExperienceIdentifier: value})
		}
   },
   initialTruth: 'location',
   // Use replaceState so the browser's back/forward button will skip over these page changes.
   replaceState: true,
});

export default function configureStore(initialState = {}) {
	return finalCreateStore(reducer, initialState, storeEnhancer);
}