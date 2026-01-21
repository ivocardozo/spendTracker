import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import styles from './BalanceCard.module.css';

const BalanceCard = () => {
    const { balance, income, expense } = useTransactions();

    return (
        <div className={styles.card}>
            <div className={styles.balanceContainer}>
                <span className={styles.label}>Total Balance</span>
                <h2 className={styles.balance}>
                    ${balance.toFixed(2)}
                </h2>
            </div>

            <div className={styles.statsRow}>
                <div className={styles.statItem}>
                    <div className={styles.icon}>
                        ↓
                    </div>
                    <div>
                        <div className={styles.label}>Income</div>
                        <div className={styles.amount}>${income.toFixed(2)}</div>
                    </div>
                </div>

                <div className={styles.statItem}>
                    <div className={styles.icon}>
                        ↑
                    </div>
                    <div>
                        <div className={styles.label}>Expense</div>
                        <div className={styles.amount}>${expense.toFixed(2)}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BalanceCard;
