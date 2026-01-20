import React from "react";
import styles from "./IdeaCard.module.css";

export default function IdeaCard(props) {
  return (
    <div className={`${styles.container} bg-success`}>
      <img src={props.traineeImg} alt=""/>
      <h2>{props.name}</h2>
      <p>{props.desc}</p>
      <button></button>
    </div>
  );
}
