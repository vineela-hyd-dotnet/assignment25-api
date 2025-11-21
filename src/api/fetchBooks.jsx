
import axios from "axios";

const API_URL = "http://localhost:5191/api/Books";

const fetchBooks = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw error;
  }
};



export default fetchBooks;
