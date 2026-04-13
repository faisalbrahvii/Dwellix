import About from "./components/pages/About";
import Categories from "./components/pages/Categories";
import DetailsAboutWeb from "./components/pages/DetailsAboutWeb";
import Footer from "./components/pages/Footer";
import HomeDisplay from "./components/pages/HomeDisplay";
import Navbar from "./components/pages/Navbar";

function App() {
  return (
    <>
      
      <Navbar/>
      <HomeDisplay/>
      <About/>
      <Categories/>
      <DetailsAboutWeb/>
      <Footer/>
    </>
  );
}

export default App;