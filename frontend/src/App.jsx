import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css'; 

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Marvel from './pages/Marvel';
import DC from './pages/DC';
import Detalle from './pages/Detalle';
import Panel from './pages/Panel'; 

function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marvel" element={<Marvel />} />
          <Route path="/dc" element={<DC />} />
          <Route path="/detalle/:id" element={<Detalle />} /> 
          <Route path="/panel" element={<Panel />} /> 
        </Routes>
      </div>

      <ToastContainer theme="dark" position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;