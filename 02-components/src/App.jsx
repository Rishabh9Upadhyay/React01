import React from 'react'
import Card from './components/Card'
import Navbar from './components/Navbar';

const App = () => {
  const user  = 'Rishabh';
  return (
    <div>
      <Navbar />
      <Navbar />
      <Navbar />
      <Navbar />
      <Card />
      <Card />
    </div>
  )
}

export default App