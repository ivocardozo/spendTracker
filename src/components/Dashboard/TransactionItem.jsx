import React from 'react';
import styles from './TransactionItem.module.css';

const TransactionItem = ({ transaction }) => {
    const isIncome = transaction.type === 'income';

    // Generic icons based on category
    const getIcon = (cat) => {
        switch (cat.toLowerCase()) {
            case 'food': return '🍔';
            case 'transport': return '🚌';
            case 'fuel': return '⛽';
            case 'shopping': return '🛒';
            case 'bills': return '🧾';
            case 'entertainment': return '🎬';
            case 'health': return '💊';
            case 'salary': return '💰';
            case 'gift': return '🎁';
            default: return '🏷️';
        }
    };

    return (
        <div className={styles.item}>
            <div className={styles.iconContainer}>
                {getIcon(transaction.category)}
            </div>
            <div className={styles.content}>
                <div className={styles.topRow}>
                    <span className={styles.category}>{transaction.category}</span>
                    <span className={`${styles.amount} ${isIncome ? styles.income : styles.expense}`}>
                        {Number(transaction.amount).toFixed(2)}
                    </span>
                </div>
                <div className={styles.bottomRow}>
                    <span className={styles.note}>{transaction.note || new Date(transaction.date).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    );
};

export default TransactionItem;
