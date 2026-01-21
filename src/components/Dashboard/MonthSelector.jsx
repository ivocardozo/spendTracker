import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import styles from './MonthSelector.module.css';

const MonthSelector = () => {
    const { selectedMonth, setSelectedMonth } = useTransactions();

    const handleMonthChange = (e) => {
        setSelectedMonth(e.target.value);
    };

    return (
        <div className={styles.selector}>
            <label htmlFor="month-select" className={styles.label}>
                Month:
            </label>
            <input
                id="month-select"
                type="month"
                value={selectedMonth}
                onChange={handleMonthChange}
                className={styles.input}
            />
        </div>
    );
};

export default MonthSelector;
