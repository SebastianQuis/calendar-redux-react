import { useCalendarStore } from "../hooks/useCalendarStore"
import { useUiStore } from "../hooks/useUiStore";

export const FloatButtonDeleteEvent = () => {

    const { startDeleteEvent, hasSelectEvent } = useCalendarStore();
    const { isDateModalOpen } = useUiStore();



    const deleteEvent = () => {
        startDeleteEvent();
    };

    return (
        hasSelectEvent && isDateModalOpen === false ? (
            <button className="btn btn-danger delete" onClick={deleteEvent}>
                Eliminar
            </button>
        ) : (<></>)
    )
}
