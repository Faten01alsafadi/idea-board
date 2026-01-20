import IdeaCard from "../../components/IdeaCard/IdeaCard"
import styles from "./IdeaCardContainer.module.css"
import laraImg from "../../assets/images/photo_2025-12-02_12-46-30.png"
import fajerImg from "../../assets/images/photo_2025-12-02_12-38-37.png"
import lunaImg from "../../assets/images/photo_2025-12-02_12-39-26.png"
import atheerImg from "../../assets/images/photo_2025-12-02_12-46-26.png"
function IdeaCardContainer() {
  return (
    <div className={`${styles.container} d-flex  `}>
      <IdeaCard name="lara" desc="lorem loem " traineeImg={laraImg}/>
      <IdeaCard name="fajer" desc="lorem loem " traineeImg={fajerImg}/>
      <IdeaCard name="luna" desc="lorem loem " traineeImg={lunaImg}/>
      <IdeaCard name="atheer" desc="lorem loem " traineeImg={atheerImg}/>
    </div>
  )
}

export default IdeaCardContainer
