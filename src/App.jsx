import React, { useState } from 'react';
import { TransactionProvider } from './context/TransactionContext';
import AppContainer from './components/Layout/AppContainer';
import Header from './components/Layout/Header';
import DateFilter from './components/Dashboard/DateFilter';
import BalanceCard from './components/Dashboard/BalanceCard';
import TransactionList from './components/Dashboard/TransactionList';
import AddTransactionModal from './components/Entry/AddTransactionModal';
import styles from './App.module.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <TransactionProvider>
      <AppContainer>
        <Header />
        <main>
          <BalanceCard />
          <DateFilter />
          <TransactionList />
        </main>

        <button
          onClick={() => setIsModalOpen(true)}
          className={styles.fab}
        >
          <span className={styles.plus}>+</span>
        </button>

        {isModalOpen && <AddTransactionModal onClose={() => setIsModalOpen(false)} />}
      </AppContainer>
    </TransactionProvider>
  );
}

export default App;
