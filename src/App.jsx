import { BrowserRouter as Router, Route, Routes } from "react-router";
import Home from "./pages/home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import PageContainer from "./containers/PageContainer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Detail from "./pages/Detail";
import Cart from "./pages/Cart";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Router>
        <PageContainer>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<Detail />} />
          <Route path="/cart" element={<Cart />} />
          
        </Routes>
        </PageContainer> 
        <Footer /> 
      </Router>
    </div>
  );
};

export default App;