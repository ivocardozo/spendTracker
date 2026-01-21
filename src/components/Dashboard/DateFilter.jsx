import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import styles from './DateFilter.module.css';

const DateFilter = () => {
    const {
        filterType, setFilterType,
        selectedMonth, setSelectedMonth,
        selectedDate, setSelectedDate
    } = useTransactions();

    return (
        <div className={styles.container}>
            <div className={styles.toggleContainer}>
                <button
                    className={`${styles.toggleBtn} ${filterType === 'month' ? styles.active : ''}`}
                    onClick={() => setFilterType('month')}
                >
                    Month
                </button>
                <button
                    className={`${styles.toggleBtn} ${filterType === 'day' ? styles.active : ''}`}
                    onClick={() => setFilterType('day')}
                >
                    Day
                </button>
            </div>

            {filterType === 'month' ? (
                <div className={styles.inputGroup}>
                    <label htmlFor="month-select" className={styles.label}>
                        Month:
                    </label>
                    <input
                        id="month-select"
                        type="month"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className={styles.input}
                    />
                </div>
            ) : (
                <div className={styles.inputGroup}>
                    <label htmlFor="date-select" className={styles.label}>
                        Date:
                    </label>
                    <input
                        id="date-select"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className={styles.input}
                    />
                </div>
            )}
        </div>
    );
};

export default DateFilter;
