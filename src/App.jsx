import React from 'react'
import Counter from './components/Counter'
import FilteredList from './components/FilteredList'
import styles from './App.module.scss'

function App() {
  return (
    <div className={styles.app}>
      <h1 className={styles.title}>"UseCallback + UseMemo"</h1>
      <Counter />
      <FilteredList />
    </div>
  )
}

export default App