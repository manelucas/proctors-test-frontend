import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { List } from './pages/Articles/List';
import { Item } from './pages/Articles/Item';

function App() {
  return (
    <BrowserRouter>
      <div className='container'>
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/article/:id" element={<Item />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App;
