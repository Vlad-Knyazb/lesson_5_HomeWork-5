import React from 'react'
import styles from '../App.module.scss'

const ChildButton = React.memo(({ onClick, label }) => {
  console.log(`ChildButton рендерится: ${label}`)
  
  return (
    <button 
      className={styles.button} 
      onClick={onClick}
    >
      {label}
    </button>
  )
})

ChildButton.displayName = 'ChildButton'
export default ChildButton;