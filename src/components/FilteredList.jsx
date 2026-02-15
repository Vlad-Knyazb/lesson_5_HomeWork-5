import React, { useState, useMemo, useCallback } from 'react'
import ChildButton from './ChildButton'
import styles from '../App.module.scss'

const FilteredList = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
    { id: 4, name: 'David' }
  ])
  
  const [filter, setFilter] = useState('')
  const [newUserName, setNewUserName] = useState('')

  console.log('FilteredList рендерится')

  const filteredUsers = useMemo(() => {
    console.log('Выполняется фильтрация пользователей')
    return users.filter(user => 
      user.name.toLowerCase().includes(filter.toLowerCase())
    )
  }, [users, filter])

  const handleAddUser = useCallback(() => {
    if (newUserName.trim()) {
      console.log('Добавление нового пользователя')
      setUsers(prev => [
        ...prev,
        { id: Date.now(), name: newUserName.trim() }
      ])
      setNewUserName('')
    }
  }, [newUserName])

  return (
    <div className={styles.filteredList}>
      <h2>Задание-2: useMemo + useCallback</h2>
      <div className={styles.filterSection}>
        <input
          type="text"
          placeholder="Фильтр по имени..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className={styles.filterInput}
        />
      </div>

      <div className={styles.userList}>
        <h3>Список пользователей:</h3>
        {filteredUsers.map(user => (
          <div key={user.id} className={styles.userItem}>
            {user.name}
          </div>
        ))}
      </div>

      <div className={styles.addSection}>
        <input
          type="text"
          placeholder="Имя нового пользователя"
          value={newUserName}
          onChange={(e) => setNewUserName(e.target.value)}
          className={styles.addInput}
        />
        <ChildButton 
          onClick={handleAddUser} 
          label="Добавить пользователя"
        />
      </div>

      <p className={styles.note}>
      </p>
    </div>
  )
}

export default FilteredList