import { useCalendarStore } from "../hooks/useCalendarStore"
import { useUiStore } from "../hooks/useUiStore";

export const FloatButtonNewEvent = () => {

    const { setActiveEvent } = useCalendarStore();
    const { openDateModal } = useUiStore();


    const addNewEvent = () => {
        setActiveEvent({
            title: '',
            notes: '',
            start: new Date(),
            end: new Date(),
            bgColor: '#fafafa',
            user: {
                _id: '123',
                name: 'Sebastian'
            }
        });
        openDateModal();
    };

    return (
        <button className="btn btn-primary fab" onClick={addNewEvent}>
            Nuevo
        </button>
    )
}
