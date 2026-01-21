import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import TransactionItem from './TransactionItem';
import styles from './TransactionList.module.css';

const TransactionList = () => {
    const { filteredTransactions, income, expense, filterType } = useTransactions();

    if (filteredTransactions.length === 0) {
        return (
            <div className={styles.empty}>
                {filterType === 'month'
                    ? 'No transactions for this month.'
                    : 'No transactions for this date.'}
            </div>
        );
    }

    // Group transactions by Date
    const groupedTransactions = filteredTransactions.reduce((groups, transaction) => {
        const date = new Date(transaction.date);
        const dateString = date.toLocaleDateString('en-US', {
            weekday: 'long',
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }); // e.g., Sunday, 08 Nov 2020

        if (!groups[dateString]) {
            groups[dateString] = [];
        }
        groups[dateString].push(transaction);
        return groups;
    }, {});

    // Sort dates descending
    const sortedDates = Object.keys(groupedTransactions).sort((a, b) => {
        return new Date(groupedTransactions[b][0].date) - new Date(groupedTransactions[a][0].date);
    });

    return (
        <div className={styles.listContainer}>
            {/* Summary Bar */}
            <div className={styles.summaryBar}>
                <div className={styles.incomeSummary}>
                    <span className={styles.summaryLabel}>Income</span>
                    <span className={styles.summaryValue}>${income.toFixed(2)}</span>
                </div>
                <div className={styles.expenseSummary}>
                    <span className={styles.summaryLabel}>Expense</span>
                    <span className={styles.summaryValue}>${expense.toFixed(2)}</span>
                </div>
            </div>

            {/* List */}
            {sortedDates.map(date => {
                const dayTransactions = groupedTransactions[date];
                const dayTotal = dayTransactions.reduce((acc, t) => {
                    return t.type === 'income' ? acc + Number(t.amount) : acc - Number(t.amount);
                }, 0);

                return (
                    <div key={date} className={styles.group}>
                        <div className={styles.groupHeader}>
                            <span className={styles.groupDate}>{date}</span>
                            <span className={`${styles.groupTotal} ${dayTotal >= 0 ? styles.positive : styles.negative}`}>
                                {dayTotal >= 0 ? '+' : '-'}${Math.abs(dayTotal).toFixed(2)}
                            </span>
                        </div>
                        {dayTransactions.map(t => (
                            <TransactionItem key={t.id} transaction={t} />
                        ))}
                    </div>
                );
            })}
        </div>
    );
};

export default TransactionList;
