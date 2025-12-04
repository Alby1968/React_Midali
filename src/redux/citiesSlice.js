import {createSlice} from '@reduxjs/toolkit';
export const citiesSlice = createSlice ({
    name: 'cities',
    initialState: {
        value:  [{
            id: 0, 
            name: 'Tokyo',
            description: 'Tokyo is the capital of Japan',
            imgUrl: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dG9reW98ZW58MHx8MHx8fDA%3D',
            isVisited: false,
        },
        {
            id: 1, 
            name: 'New York',
            description: 'New York is in USA',
            imgUrl: 'https://plus.unsplash.com/premium_photo-1682656220562-32fde8256295?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bmV3JTIweW9ya3xlbnwwfHwwfHx8MA%3D%3D',
            isVisited: false,

        },
        {
            id: 2, 
            name: 'Rome',
            description: 'Rome is the capital of Italy',
            imgUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm9tZXxlbnwwfHwwfHx8MA%3D%3D',
            isVisited: false,

        },
        {
            id:3,
            name: 'Paris',
            description: 'Paris is the capital of French',
            imgUrl: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGFyaXN8ZW58MHx8MHx8fDA%3D',
            isVisited:true
        }
    ]
    },
    reducers: {
        add: (state,action)  => {
            state.value.push(action.payload)
    },
},
})

export const {add} = citiesSlice.actions
export const citiesReducer = citiesSlice.reducer


            





