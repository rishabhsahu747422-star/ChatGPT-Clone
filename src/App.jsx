import React, { useState } from 'react'
import Welcome from './components/Welcome'
import Home from './components/Home'

const App = () => {

  const [Login,setLogin]=useState(true)

  return (
    <div>
      {
        Login ? <Welcome toggle={()=> setLogin(false)} /> :<Home/>
      }
      
      
    </div>
  )
}

export default App
