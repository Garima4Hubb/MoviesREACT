import './css/App.css'
import MovieCard from './Components/MovieCard'
import Home from './pages/Home'
import Favorite from './pages/Favorite'
import {Route, Routes} from 'react-router-dom'
import NavBar from './Components/NavBar'

function App() {
  return(
    <div>
      <NavBar/>
    <main className='main-content'>
      <Routes>
        <Route path= "/" element={<Home/>}/>
        <Route path= "/favorites" element={<Favorite/>}/>
      </Routes>
    </main>
    </div>
  )
}
export default App