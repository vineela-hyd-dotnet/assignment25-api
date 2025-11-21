import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function AddBook() {
   const [books, setbooks] = useState({ name: "", author: "", price: "", quantity: "" });

  
    const navigate=useNavigate();
    
    const handlesubmit=async(e)=>{
        e.preventDefault();
        try{
        await axios.post("http://localhost:5191/api/Books", books);

       
        alert("Book added successfully")
      navigate("/");
        }
        catch(err){
            alert("Failed to post data",err)
        }
       
    }
  return (
    <div className='add'>
        <form className='form' onSubmit={handlesubmit}>
            <div className="row">
            <label>Book Name </label>
            <input type='text' name='name' value={books.name} onChange={(e)=>{setbooks({...books,name:e.target.value})}}/>
</div>
<div className="row">
    <label>Author</label>
    <input type='text' value={books.author} onChange={(e)=>setbooks({...books,author:e.target.value})}/>
</div>

<div className="row">
     <label>Price</label>
    <input type='number' value={books.price} onChange={(e)=>setbooks({...books,price:e.target.value})}/>
</div>

<div className="row">
     <label>Quantity</label>
    <input type='number' value={books.quantity} onChange={(e)=>setbooks({...books,quantity:e.target.value})}/>
</div>
<button type='submit'>Add Book</button>

        </form>
        
    </div>
  )
}

export default AddBook