import React from 'react'
import { render } from 'react-dom'
import { Provider } from 'react-redux'
import { BrowserRouter as Router, Route } from 'react-router-dom'
import App from './scripts/components/App'
import configureStore from './scripts/redux/store';


let initialState = {};
const store = configureStore(initialState)
//store.dispatch(getExperiences());

render(
	<Provider store={store}>
 		<Router>
    		<Route path="/:page?" component={App} />
   	</Router>
	</Provider>,
  document.getElementById('root')
)
