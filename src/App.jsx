import React, { useState } from 'react';
import { TransactionProvider } from './context/TransactionContext';
import AppContainer from './components/Layout/AppContainer';
import Header from './components/Layout/Header';
import Tabs from './components/Navigation/Tabs';
import DateFilter from './components/Dashboard/DateFilter';
import BalanceCard from './components/Dashboard/BalanceCard';
import TransactionList from './components/Dashboard/TransactionList';
import AddTransactionModal from './components/Entry/AddTransactionModal';
import styles from './App.module.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('transactions');

  return (
    <TransactionProvider>
      <AppContainer>
        <Header />
        <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
        <main>
          {activeTab === 'transactions' && (
            <>
              <BalanceCard />
              <DateFilter />
              <TransactionList />
            </>
          )}
          {activeTab !== 'transactions' && (
            <div style={{ padding: '40px', textAlign: 'center', color: '#757575' }}>
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} View
            </div>
          )}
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
