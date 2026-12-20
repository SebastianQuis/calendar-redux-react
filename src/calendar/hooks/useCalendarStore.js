import { useDispatch, useSelector } from "react-redux"
import { onAddNewEvent, onDeleteEvent, onSetActiveEvent, onUpdateEvent } from "../../store/calendar/calendarSlice";



export const useCalendarStore = () => {
    const dispatch = useDispatch();

    const { events, activeEvent } = useSelector(state => state.calendar);


    const setActiveEvent = (calendarEvent) => {
        dispatch(onSetActiveEvent(calendarEvent));
    }

    const startSavingEvent = async (calendarEvent) => {

        if (calendarEvent.id) {
            // actualizar evento
            dispatch(onUpdateEvent({ ...calendarEvent }));
        } else {
            // creando el evento
            dispatch(onAddNewEvent({
                id: new Date().getTime(),
                ...calendarEvent,
            }))
        }
    }


    const startDeleteEvent = () => {
        dispatch(onDeleteEvent())
    }

    return {
        // propiedades
        events,
        activeEvent,
        hasSelectEvent: !!activeEvent,

        // metodos
        setActiveEvent,
        startSavingEvent,
        startDeleteEvent
    }

}


