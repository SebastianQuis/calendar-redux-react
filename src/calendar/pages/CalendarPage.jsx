import { Calendar, } from 'react-big-calendar'
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { localizer } from "../../helpers/calendarLocalizer";
import { getMessagesEs } from "../../helpers/getMessages";
import CalendarEvent from '../components/CalendarEvent';
import { useEffect, useState } from "react";
import CalendarModal from "../components/CalendarModal";
import Navbar from '../components/Navbar';
import { useUiStore } from '../hooks/useUiStore';
import { useCalendarStore } from '../hooks/useCalendarStore';
import { FloatButtonNewEvent } from '../components/FloatButtonNewEvent';
import { FloatButtonDeleteEvent } from '../components/FloatButtonDeleteEvent';
import { useAuthStore } from '../../auth/hooks/useAuthStore';



export default function CalendarPage() {



    const [view, setView] = useState(localStorage.getItem('lastView') || 'month');
    const [date, setDate] = useState(new Date());

    const { openDateModal } = useUiStore();
    const { user } = useAuthStore();
    const { events, setActiveEvent, hasSelectEvent, startGetEvents } = useCalendarStore();

    const onChangeView = (event) => {
        setView(event.toString());
        localStorage.setItem('lastView', String(event));
    }

    // const onSelectSlot = (slotInfo) => {
    // };

    const onSelectEvent = (event) => {
        // mandando el valor al activeEvent del store!!
        setActiveEvent(event);
    };

    const onDoubleClick = (event) => {
        openDateModal();
    };


    const eventStyleGetter = (event) => {

        const myOwnEvents = event.user._id === user.uid


        const style = {
            backgroundColor: myOwnEvents ? '#4d80d7ff' : '#5d5e60ff',
            borderRadius: '0px',
            opacity: 0.8,
            color: 'white',
            border: hasSelectEvent ? '2px solid #174EA6' : 'none',
        }

        return {
            style
        }
    }


    useEffect(() => {
        startGetEvents();
    }, [])


    return (
        <div>

            <Navbar />

            <Calendar
                localizer={localizer}
                culture="es"
                events={events}
                startAccessor="start"
                endAccessor="end"
                view={view}
                onView={onChangeView}
                style={{ height: 'calc(100vh - 30px)' }}
                messages={getMessagesEs()}
                eventPropGetter={eventStyleGetter}
                components={{
                    event: CalendarEvent
                }}
                selectable={true}
                // onSelectSlot={onSelectSlot}
                onSelectEvent={onSelectEvent}
                onDoubleClickEvent={onDoubleClick}
                date={date}
                onNavigate={setDate}
            />


            <CalendarModal />



            <FloatButtonNewEvent />

            <FloatButtonDeleteEvent />
        </div>
    )
}
