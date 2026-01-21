import React from 'react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <h1 className={styles.title}>
                November
            </h1>
            <div className={styles.actions}>
                <button className={styles.actionBtn}>+</button>
                <button className={styles.actionBtn}>⋮</button>
            </div>
        </header>
    );
};

export default Header;
