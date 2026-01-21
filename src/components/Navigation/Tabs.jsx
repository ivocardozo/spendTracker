import React from 'react';
import styles from './Tabs.module.css';

const Tabs = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'spending', label: 'Spending', icon: '🏷️' },
        { id: 'transactions', label: 'Transactions', icon: '📝' },
        { id: 'categories', label: 'Categories', icon: '🗄️' },
        { id: 'accounts', label: 'Accounts', icon: '👥' },
    ];

    return (
        <div className={styles.container}>
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
                    onClick={() => onTabChange(tab.id)}
                >
                    <span className={styles.icon}>{tab.icon}</span>
                    <span className={styles.label}>{tab.label}</span>
                </button>
            ))}
        </div>
    );
};

export default Tabs;
