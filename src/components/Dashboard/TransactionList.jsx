import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import TransactionItem from './TransactionItem';
import styles from './TransactionList.module.css';

const TransactionList = () => {
    const { filteredTransactions, filterType } = useTransactions();

    if (filteredTransactions.length === 0) {
        return (
            <div className={styles.empty}>
                {filterType === 'month'
                    ? 'No transactions for this month.'
                    : 'No transactions for this date.'}
            </div>
        );
    }

    return (
        <div className={styles.listContainer}>
            <h3 className={styles.title}>Recent Activity</h3>
            {filteredTransactions.map(t => (
                <TransactionItem key={t.id} transaction={t} />
            ))}
        </div>
    );
};

export default TransactionList;
