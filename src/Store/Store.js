import {configureStore} from '@reduxjs/toolkit';
import authReducer from './Auth.js'

const Store = configureStore({

    reducer:{
        auth : authReducer
    }

})

export default Store;