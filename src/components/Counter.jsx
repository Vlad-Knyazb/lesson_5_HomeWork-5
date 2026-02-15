import React, { useState, useCallback } from 'react'
import ChildButton from './ChildButton'
import styles from '../App.module.scss'

const Counter = () => {
  const [count, setCount] = useState(0)
  
  console.log('Counter рендерится')

  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1)
  }, []);

  return (
    <div className={styles.counter}>
      <h2>Задание-1: useCallback + React.memo</h2>
      <p className={styles.count}>Счётчик: {count}</p>
      <ChildButton 
        onClick={handleIncrement} 
        label="Увеличить счётчик"
      />
      <p className={styles.note}>
      </p>
    </div>
  )
}

export default Counter