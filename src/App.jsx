
import IdeaCard from "./components/IdeaCard/IdeaCard"
import IdeaForm from "./sections/IdeaForm/IdeaForm"
import Nav from "./sections/NavBar/NavBar"
import IdeaCardContainer from "./sections/IdeaCardContainer/IdeaCardContainer"

function App() {


  return (
    <>
   <Nav firstLink="home" secLink="about" therdtLink="contact"/>
   <IdeaForm/>
   <IdeaCardContainer/>
    </>
  )
}

export default App
