import React, { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import styles from './AddTransactionModal.module.css';

const AddTransactionModal = ({ onClose }) => {
    const { addTransaction } = useTransactions();
    const [type, setType] = useState('expense');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [note, setNote] = useState('');
    const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!amount) return;

        addTransaction({
            type,
            amount,
            category,
            note,
            date: new Date(date).toISOString()
        });
        onClose();
    };

    const categories = type === 'income'
        ? ['Salary', 'Freelance', 'Gift', 'Other']
        : ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'];

    return (
        <div className={styles.overlay} onClick={onClose}>

            <div
                className={`${styles.modal} slide-up`}
                onClick={e => e.stopPropagation()}
            >
                <div className={styles.header}>
                    <h2 className={styles.title}>Add Transaction</h2>
                    <button onClick={onClose} className={styles.closeBtn}>×</button>
                </div>

                <div className={styles.typeToggle}>
                    <button
                        className={`${styles.toggleBtn} ${type === 'expense' ? styles.expenseActive : ''}`}
                        onClick={() => setType('expense')}
                    >
                        Expense
                    </button>
                    <button
                        className={`${styles.toggleBtn} ${type === 'income' ? styles.incomeActive : ''}`}
                        onClick={() => setType('income')}
                    >
                        Income
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label className={styles.label}>Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                            placeholder="0.00"
                            step="0.01"
                            autoFocus
                            className={`${styles.input} ${styles.amountInput}`}
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Category</label>
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className={styles.select}
                        >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Note (Optional)</label>
                        <input
                            type="text"
                            value={note}
                            onChange={e => setNote(e.target.value)}
                            placeholder="Description..."
                            className={styles.input}
                        />
                    </div>

                    <button
                        type="submit"
                        className={styles.submitBtn}
                    >
                        Save Transaction
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddTransactionModal;
