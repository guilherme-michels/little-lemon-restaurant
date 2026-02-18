import { useReducer } from 'react';
import clsx from 'clsx';
import availableTimesReducer from '../../store/bookingForm/availableTimesReducer';
import { initializeTimes } from '../../store/bookingForm/initializetimes';
import { UPDATE_DATE } from '../../store/actionTypes';
import BookingForm from './BookingForm/BookingForm';
import styles from './reservations.module.css';

export default function Reservations() {
  const [availableTimes, dispatch] = useReducer(
    availableTimesReducer,
    initializeTimes(),
  );

  const handleDateChange = (date) => {
    dispatch({ type: UPDATE_DATE, date });
  };

  return (
    <main className={clsx('container', styles.reservationContainer)}>
      <section className="flexColumn">
        <h1>Reservations</h1>
        <section>
          <BookingForm
            availableTimes={availableTimes}
            onDateChange={handleDateChange}
          />
        </section>
      </section>
    </main>
  );
}