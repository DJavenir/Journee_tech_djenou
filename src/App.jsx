import Header from "./components/Header";
import Footer from "./components/Footer";
import Titre from "./components/Titre";
import Inscription from "./components/Inscription";
import Chiffre from "./components/Chiffre"; 
import Programme from "./components/Programme";
function App() {
  
  return (
    <>
      <Header />
      <main>
        <Titre />
        <Chiffre />
        <Programme />
        <Inscription /> 
      </main>
      <Footer />


    </>
  );
}

export default App;
