import { useDispatch, useSelector } from "react-redux"
import { onAddNewEvent, onDeleteEvent, onSetActiveEvent, onUpdateEvent, onLoadEvents } from "../../store/calendar/calendarSlice";
import calendarApi from "../../api/calendarApi";
import { eventsStringToDate } from "../../helpers/eventsStringToDate";
import swal from 'sweetalert';



export const useCalendarStore = () => {
    const dispatch = useDispatch();

    const { events, activeEvent } = useSelector(state => state.calendar);
    const { user } = useSelector(state => state.auth);


    const setActiveEvent = (calendarEvent) => {
        dispatch(onSetActiveEvent(calendarEvent));
    }

    const startSavingEvent = async (calendarEvent) => {

        try {
            if (calendarEvent.id) {
                await calendarApi.put(`/events/${calendarEvent.id}`, calendarEvent);
                dispatch(onUpdateEvent({ ...calendarEvent, user }));
            } else {

                const { data } = await calendarApi.post('/events', calendarEvent);

                dispatch(onAddNewEvent({
                    id: data.event.id,
                    user,
                    ...calendarEvent,
                }))
            }

        } catch (error) {
            console.log("error: ", error);
            swal('Error al guardar', error.response.data.msg, 'error')
        }

    }


    const startDeleteEvent = async () => {
        try {
            // console.log("activeEvent: ", activeEvent);
            const resp = await calendarApi.delete(`/events/${activeEvent.id}`);
            console.log(resp);

            swal('Evento eliminado', 'El evento ha sido eliminado correctamente', 'success');
            dispatch(onDeleteEvent())
        } catch (error) {
            console.log("error: ", error);
            swal('Error al eliminar', error.response.data.msg, 'error')
        }
    }


    const startGetEvents = async () => {
        try {
            const { data } = await calendarApi.get('/events');

            const parsedEvents = eventsStringToDate(data.events);
            dispatch(onLoadEvents(parsedEvents));
        } catch (error) {
            console.log("error al cargar eventos:");
            console.log(error);
        }
    }

    return {
        // propiedades
        events,
        activeEvent,
        hasSelectEvent: !!activeEvent,

        // metodos
        setActiveEvent,
        startSavingEvent,
        startDeleteEvent,
        startGetEvents
    }

}


