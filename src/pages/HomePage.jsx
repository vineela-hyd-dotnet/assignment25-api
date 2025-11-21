import React from 'react'
import Spinner from '../components/Spinner'
import ErrorAlert from '../components/ErrorAlert'
import BookList from '../components/BookList'
import fetchBooks from '../api/fetchBooks'
import { useState } from 'react'
import { useEffect } from 'react'
import {useNavigate} from 'react-router-dom'
function HomePage() {
    const navigate=useNavigate();
    const[books,setbooks]=useState([])
    const[loading,setloading]=useState(true)
    const[error,setError]=useState("");
    useEffect(()=>{
        const loadbooks=async()=> {
            try{
               const data= await fetchBooks();
                setbooks(data);
            }
            catch{
                setError("failed to load books")
            }
            finally{
                setloading(false)
            }
        };
        loadbooks();
            
},[]);

if(loading)return <Spinner/>
  return (
    
    <div className='home'>
         <button onClick={()=>navigate(`/add`)} className='btnadd'>Add Book</button>
    <h2>Book List</h2>

    {loading&&<Spinner/>}

    {error&&<ErrorAlert message={error}/>}
    {!loading&&!error&&<BookList books={books} />}
    </div>
  )
}

export default HomePage