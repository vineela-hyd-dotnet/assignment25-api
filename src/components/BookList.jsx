import React from 'react'
import {useNavigate} from 'react-router-dom'

const BookList = ({books}) => {
    const navigate=useNavigate();
  return (
    
    <div className='book-list'>
              

                <table border="1" cellPadding={10} >
                    <thead>
                        <tr>                        <th>Id</th>
                        <th>Name</th>
                        <th>Author</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>
                    {books.map((book)=>(

                        <tr key={book.id}>
                          <td>{book.id}</td>
                        <td>{book.name}</td>
                        <td>{book.author}</td>
                        <td>{book.price}</td>
                        <td>{book.quantity}</td>
                        <div className="btns">
                        <td><button onClick={()=>navigate(`/update/${book.id}`)}>Update</button>
                       <button onClick={()=>navigate(`/delete/${book.id}`)}>Delete</button></td>
                       </div>
                        </tr>
                    ))}
                    </tbody>
                </table>
           
            </div>
        
        
   
  )
}

export default BookList