import React from 'react'
import { render } from 'react-dom'
import { Provider } from 'react-redux'
import App from './scripts/components/App'
// import reducer from './scripts/redux/reducers'
import configureStore from './scripts/redux/store';

let initialState = {};
const store = configureStore(initialState)

render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
)