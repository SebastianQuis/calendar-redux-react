import { createSlice } from '@reduxjs/toolkit';
// import { addHours } from 'date-fns';


// const tempEvent = {
//     id: new Date().getTime(),
//     title: 'Cumple de xdd',
//     notes: 'traer tortita',
//     start: new Date(),
//     end: addHours(new Date(), 2),
//     bgColor: '#fafafa',
//     user: {
//         _id: '123',
//         name: 'Fernando'
//     }
// }


export const CalendarSlice = createSlice({
    name: 'calendar',
    initialState: {
        isLoading: true,
        events: [],
        activeEvent: null,
    },
    reducers: {
        onSetActiveEvent: (state, action) => {
            state.activeEvent = action.payload;
        },
        onAddNewEvent: (state, action) => {
            state.events.push(action.payload);
            state.activeEvent = null; // limpiando el evento seleccionado
        },
        onUpdateEvent: (state, action) => {
            state.events = state.events.map(event => {
                if (event.id === action.payload.id) {
                    return action.payload;
                }
                return event;
            });
            state.activeEvent = null; // limpiando el evento seleccionado
        },
        onDeleteEvent: (state) => {
            state.events = state.events.filter(event => event.id !== state.activeEvent.id);
            state.activeEvent = null; // limpiando el evento seleccionado
        },
        onLoadEvents: (state, action) => {
            state.isLoading = false;
            state.events = action.payload;
        },
        clearState: (state) => {
            state.isLoading = true;
            state.events = [];
            state.activeEvent = null;
        }
    }
});


// Action creators are generated for each case reducer function
export const { onSetActiveEvent, onAddNewEvent, onUpdateEvent, onDeleteEvent, onLoadEvents, clearState } = CalendarSlice.actions;
