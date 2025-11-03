import { useState } from 'react'
import Weather from './component/Weather'
import { BrowserRouter as BrowseRouter, Routes as Routers, Route } from 'react-router-dom';
import './App.css'

function App() {

  return (
    <>
      <BrowseRouter>
        <Routers>
          <Route path="/" element={<Weather/>} />
        </Routers>
      </BrowseRouter>
    </>
  )
}

export default App
