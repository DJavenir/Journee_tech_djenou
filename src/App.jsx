import Header from "./components/header";
import Footer from "./components/Footer";
import Titre from "./components/Titre";
import Inscription from "./components/Inscription";
import Chiffre from "./Chiffre"; 
function App() {
  
  return (
    <>
      <Header />
      <main>
        <Titre />
        <Chiffre />
        <Inscription /> 
      </main>
      <Footer />


    </>
  );
}

export default App;
