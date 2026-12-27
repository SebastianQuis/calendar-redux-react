import { configureStore } from "@reduxjs/toolkit";
import { uiSlice } from "./ui/uiSlice";
import { CalendarSlice } from "./calendar/calendarSlice";
import { authSlice } from "./auth/authSlice";


export const store = configureStore({
    reducer: {
        ui: uiSlice.reducer,
        auth: authSlice.reducer,
        calendar: CalendarSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware({
            serializableCheck: false // no serializa con respecto a las fechas!!
        });
    }
});



// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;