/* eslint-disable react-hooks/set-state-in-effect */
import { addHours, differenceInSeconds, subHours } from 'date-fns';
import { useMemo, useState, useEffect } from 'react';
import Modal from 'react-modal';
import "react-datepicker/dist/react-datepicker.css";
import DatePicker, { registerLocale } from 'react-datepicker';
import { es } from 'date-fns/locale/es';
import swal from 'sweetalert';
import { useUiStore } from '../hooks/useUiStore';
import { useCalendarStore } from '../hooks/useCalendarStore';


registerLocale('es', es)

const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        backgroundColor: 'white',
        width: '40%',
        transform: 'translate(-50%, -50%)',
    },
};

// Make sure to bind modal to your appElement (https://reactcommunity.org/react-modal/accessibility/)
Modal.setAppElement('#root');

export default function CalendarModal() {
    // const [isModalOpen, setIsModalOpen] = useState(true);
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);

    const { isDateModalOpen, closeDateModal } = useUiStore();
    const { activeEvent, startSavingEvent } = useCalendarStore();



    const [formValue, setFormValue] = useState({
        start: new Date(),
        end: addHours(new Date(), 2),
        title: '',
        notes: ''
    });

    const titleClassError = useMemo(() => {
        if (!isFormSubmitted) return '';
        if (formValue.title.trim().length > 0) return '';

        return 'is-invalid';
    }, [formValue.title, isFormSubmitted]);




    const onInputChange = (event) => {
        const { name, value } = event.target;
        setFormValue({
            ...formValue,
            [name]: value
        });
    }

    const closeModal = () => {
        closeDateModal();
    }


    const onSubmit = async (event) => {
        event.preventDefault();
        setIsFormSubmitted(true);

        const diferrenceTime = differenceInSeconds(formValue.end, formValue.start);

        if (isNaN(diferrenceTime)) {
            swal('Error', 'Se deben seleccionar las fechas de inicio y fin correctamente', 'error');
            return;
        }

        if (diferrenceTime <= 0) {
            swal('Error', 'La fecha fin debe ser mayor a la fecha de inicio', 'error');
            return;
        }

        if (formValue.title.trim().length < 1) {
            return;
        }


        await startSavingEvent(formValue);
        setIsFormSubmitted(false);
        closeDateModal();
    }


    useEffect(() => {
        if (activeEvent !== null) {
            setFormValue({ ...activeEvent });
        }

    }, [activeEvent])





    return (
        <Modal
            isOpen={isDateModalOpen}
            onRequestClose={closeModal}
            style={customStyles}
            contentLabel="Example Modal"
            overlayClassName="modal-fondo"
            closeTimeoutMS={200}
        >
            <h1> Nuevo evento </h1>
            <hr />
            <form className="container" onSubmit={onSubmit}>

                <div className="form-group mb-2 flex flex-column">
                    <label>Fecha y hora inicio</label>
                    <DatePicker showTimeSelect timeCaption='Hora' locale='es' dateFormat="dd/MM/yyyy hh:mm" wrapperClassName="w-100" className='form-control' selected={formValue.start} onChange={(date) => setFormValue({ ...formValue, start: date, end: addHours(date, 2) })} />
                </div>

                <div className="form-group mb-2 flex flex-column">
                    <label>Fecha y hora fin</label>
                    <DatePicker showTimeSelect timeCaption='Hora' locale='es' dateFormat="dd/MM/yyyy hh:mm" wrapperClassName="w-100" className='form-control' minDate={formValue.start} selected={formValue.end} onChange={(date) => setFormValue({ ...formValue, end: date, start: subHours(date, 2) })} />
                </div>

                <div className="form-group mb-2">
                    <label>Titulo y notas</label>
                    <input
                        value={formValue.title}
                        onChange={onInputChange}
                        type="text"
                        className={`form-control ${titleClassError}`}
                        placeholder="Título del evento"
                        name="title"
                        autoComplete="off"
                    />
                    <small id="emailHelp" className="form-text text-muted">Una descripción corta</small>
                </div>

                <div className="form-group mb-2">
                    <textarea
                        // type="textarea"
                        value={formValue.notes}
                        onChange={onInputChange}
                        className="form-control"
                        placeholder="Notas"
                        // rows={5}
                        name="notes"
                    ></textarea>
                    <small id="emailHelp" className="form-text text-muted">Información adicional</small>
                </div>

                <button
                    type="submit"
                    className="btn btn-outline-primary btn-block"
                >
                    <i className="far fa-save"></i>
                    <span> Guardar</span>
                </button>

            </form>

        </Modal>
    )
}
