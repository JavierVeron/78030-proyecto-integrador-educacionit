import App from './App.jsx'
import './index.css'
import { createRoot } from 'react-dom/client'
import { createStore, applyMiddleware } from "redux"
import { Provider } from "react-redux"
import createSagaMiddleware from "redux-saga"
import { rootReducer } from './components/redux/reducers/index.js'
import rootSaga from './components/redux/sagas/index.js'

const sagaMiddleware = createSagaMiddleware();
const store = createStore(rootReducer, applyMiddleware(sagaMiddleware));
sagaMiddleware.run(rootSaga);

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)