import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import styles from './TransactionItem.module.css';

const TransactionItem = ({ transaction }) => {
    const { deleteTransaction } = useTransactions();
    const isIncome = transaction.type === 'income';

    return (
        <div className={`${styles.item} fade-in`}>
            <div className={styles.left}>
                <div className={`${styles.icon} ${isIncome ? styles.incomeIcon : styles.expenseIcon}`}>
                    {isIncome ? '+' : '-'}
                </div>
                <div className={styles.info}>
                    <div className={styles.category}>{transaction.category}</div>
                    <div className={styles.date}>
                        {new Date(transaction.date).toLocaleDateString()}
                    </div>
                </div>
            </div>

            <div className={styles.right}>
                <span className={`${styles.amount} ${isIncome ? styles.incomeAmount : styles.expenseAmount}`}>
                    {isIncome ? '+' : '-'}${Number(transaction.amount).toFixed(2)}
                </span>
                <button
                    onClick={() => deleteTransaction(transaction.id)}
                    className={styles.deleteBtn}
                >
                    ×
                </button>
            </div>
        </div>
    );
};

export default TransactionItem;
