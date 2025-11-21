import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import HomePage from './pages/HomePage'
import Update from './pages/Update'

import DeleteBook from './pages/DeleteBook'
import AddBook from './pages/AddBook'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path='/add' element={<AddBook/>}/>
    <Route path="/update/:id" element={<Update/>}/>
    <Route path='/delete/:id' element={<DeleteBook/>}/>
    </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
