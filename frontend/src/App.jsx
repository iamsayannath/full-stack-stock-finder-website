import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StockList from './pages/StockList';
import NotFound from './pages/NotFound';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StockList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;