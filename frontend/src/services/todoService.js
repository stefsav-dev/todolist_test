import axios from 'axios';

const API_URL = 'http://localhost:3000';

class TodoService {
  async getTodos(search = '') {
    try {
      const response = await axios.get(`${API_URL}/todos`, {
        params: { search },
        headers: {
          'Content-Type': 'application/json',
        }
      });
      console.log('GET response:', response.data); 
      return response.data;
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  }

  async createTodo(data) {
    try {
      console.log('Creating todo:', data); 
      const response = await axios.post(`${API_URL}/todos`, data, {
        headers: {
          'Content-Type': 'application/json',
        }
      });
      console.log('POST response:', response.data); 
      return response.data;
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  }

  async updateTodo(id, data) {
    try {
      const response = await axios.patch(`${API_URL}/todos/${id}`, data, {
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'valid-user-123',
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  }
}

export default new TodoService();