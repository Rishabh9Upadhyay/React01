import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user="Rishabh Upadhyay" age={25}/>
      <Card user="Saurabh Upadhyay" age={28}/>
      <Card user="Sarthak Sharma" age={29}/>
    </div>
  )
}

export default App