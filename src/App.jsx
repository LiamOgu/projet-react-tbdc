import { Routes, Route } from 'react-router';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import FilmPage from './pages/FilmPage/FilmPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalogue">
          <Route index element={<CataloguePage />} />
          <Route path=":id" element={<FilmPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
