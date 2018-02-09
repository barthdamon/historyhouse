import { applyMiddleware, compose, createStore } from 'redux';
import reducer from '../reducers';
import logger from 'redux-logger';
import thunkMiddleware from 'redux-thunk';

let finalCreateStore = compose(
	applyMiddleware(
		thunkMiddleware,
		logger
	),
	window.devToolsExtension ? window.devToolsExtension() : f => f
)(createStore);

export default function configureStore(initialState = {}) {
	return finalCreateStore(reducer, initialState);
}
