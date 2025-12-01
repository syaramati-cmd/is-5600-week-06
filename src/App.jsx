import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CardList from './components/CardList';
import SingleView from './components/SingleView';
import productData from './data/full-products';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<CardList data={productData} />} />
        <Route path="/product/:id" element={<SingleView data={productData} />} />
      </Routes>
    </div>
  );
}

export default App;