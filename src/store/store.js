import { configureStore } from "@reduxjs/toolkit";
import { uiSlice } from "./ui/uiSlice";
import { CalendarSlice } from "./calendar/calendarSlice";


export const store = configureStore({
    reducer: {
        calendar: CalendarSlice.reducer,
        ui: uiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware({
            serializableCheck: false // no serializa con respecto a las fechas!!
        });
    }
});



// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;