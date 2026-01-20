import React from 'react'
import styles from "./MainBtn.module.css"
function MainBtn(props) {
  return (
    <div className={styles.mainBtn}>
      <button> {props.title}</button>
      
    </div>
  )
}

export default MainBtn
