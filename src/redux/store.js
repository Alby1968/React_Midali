import {configureStore} from '@reduxjs/toolkit';
import {counteReducer} from './counterSlice';
import {citiesReducer} from './citiesSlice.js';

export default  configureStore ({
    reducer: {
        counter: counteReducer,
        cities: citiesReducer
    },
}); 