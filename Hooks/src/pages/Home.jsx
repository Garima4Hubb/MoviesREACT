import MovieCard from "../Components/MovieCard";
import { useState ,useEffect } from "react";
import "../css/Home.css"
import { searchMovies, getPopularMovies } from "../services/api";

function Home(){
    const[setSearching, setNewSearching]=useState("")
    const [movies, setMovies]=useState([])
    const[error, setError]=useState(null)
    const[loading, setLoading]=useState(true)

    useEffect(()=>{
        const loadPopularMovies = async()=>{
        try{
        const popularMovies= await getPopularMovies()
        setMovies(popularMovies)
        }catch(err){
            console.log(err)
            setError("failed to load movies....")
        }
        finally{
            setLoading(false)
        }
        }
        loadPopularMovies()
    },[])
    
    const handleSearch=(e)=>{
      e.preventDefault()
      alert(setSearching)
    }
    return (
    <div className="home">
        <form onSubmit={handleSearch} className="form-search">
            <input type="text" placeholder="Search For Movies Here....." 
            className="input-search" value={setSearching}
             onChange={(e)=>{setNewSearching(e.target.value)}}/>
            <button className="search-btn" type="submit"> Search </button>
        </form>
         <div className="movies-grid">
        {/* <Component propName={value} />  left side  → what child will call it
            right side → actual data/variable  prop name = movie
            value = movie variable*/}
           {movies.map((movie)=>( <MovieCard movie={movie} key={movie.id}/>))}  
         </div>
    </div>
    );
}

export default Home