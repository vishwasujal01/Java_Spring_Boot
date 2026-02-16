import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Backend_Url = import.meta.env.VITE_BACKEND_URL;

const Home = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  // Load users from backend
  const loadUsers = async () => {
    try {
    
      const response = await axios.get(`${Backend_Url}/getAll`);
      console.log("Backend response:", response.data);
      if (response) {
        setUsers(response.data);
      }
      
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  // Delete user directly
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`${Backend_Url}/${id}`);
      alert("User deleted successfully!");
      // Remove user from local state without reloading page
      setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* User Table */}
      <div className="container mx-auto px-6 mt-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">User List</h2>
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white">
                <th className="py-3 px-6 text-left">ID</th>
                <th className="py-3 px-6 text-left">Name</th>
                <th className="py-3 px-6 text-left">Username</th>
                <th className="py-3 px-6 text-left">Email</th>
                <th className="py-3 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-100 transition-colors duration-200"
                  >
                    <td className="py-3 px-6">{user.id}</td>
                    <td className="py-3 px-6">{user.name}</td>
                    <td className="py-3 px-6">{user.username}</td>
                    <td className="py-3 px-6">{user.email}</td>
                    <td className="py-3 px-6 flex justify-center gap-2">
                      <button onClick={() => navigate(`/view/${user.id}`)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition duration-200">
                        View
                      </button>
                      <button onClick={() => navigate(`/edit/${user.id}`)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition duration-200">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
