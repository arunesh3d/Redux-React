import { Routes, Route, BrowserRouter } from "react-router-dom";
import NavBar from './components/Navbar';
import Shop from './components/Shop';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path='/' element={
          <Shop />
        }></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
