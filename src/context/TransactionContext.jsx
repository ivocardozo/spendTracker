import React, { createContext, useContext, useState, useEffect } from 'react';

const TransactionContext = createContext();

export const useTransactions = () => useContext(TransactionContext);

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState(() => {
        try {
            const localData = localStorage.getItem('transactions');
            return localData ? JSON.parse(localData) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }, [transactions]);

    const addTransaction = (transaction) => {
        setTransactions(prev => [{ id: crypto.randomUUID(), date: new Date().toISOString(), ...transaction }, ...prev]);
    };

    const deleteTransaction = (id) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const [filterType, setFilterType] = useState('month'); // 'month' | 'day'

    const [selectedMonth, setSelectedMonth] = useState(() => {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    });

    const [selectedDate, setSelectedDate] = useState(() => {
        return new Date().toISOString().split('T')[0];
    });

    const filteredTransactions = transactions.filter(t => {
        const tDate = new Date(t.date);

        if (filterType === 'day') {
            const tDateString = tDate.toISOString().split('T')[0];
            return tDateString === selectedDate;
        } else {
            const tMonth = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
            return tMonth === selectedMonth;
        }
    });

    const balance = filteredTransactions.reduce((acc, curr) => {
        return curr.type === 'income' ? acc + Number(curr.amount) : acc - Number(curr.amount);
    }, 0);

    const income = filteredTransactions
        .filter(t => t.type === 'income')
        .reduce((acc, curr) => acc + Number(curr.amount), 0);

    const expense = filteredTransactions
        .filter(t => t.type === 'expense')
        .reduce((acc, curr) => acc + Number(curr.amount), 0);

    return (
        <TransactionContext.Provider value={{
            transactions,
            filteredTransactions,
            addTransaction,
            deleteTransaction,
            balance,
            income,
            expense,
            selectedMonth,
            setSelectedMonth,
            selectedDate,
            setSelectedDate,
            filterType,
            setFilterType
        }}>
            {children}
        </TransactionContext.Provider>
    );
};
