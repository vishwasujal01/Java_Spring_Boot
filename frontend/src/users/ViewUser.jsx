import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Backend_Url = import.meta.env.VITE_BACKEND_URL;

const ViewUser = () => {
  const { id } = useParams(); // get user id from URL
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const loadUser = async () => {
    try {
      const response = await axios.get(`${Backend_Url}/${id}`);
      console.log(response.data);
      
      setUser(response.data);
    } catch (error) {
      console.error("Error fetching user:", error);
      alert("Failed to fetch user details");
      navigate("/"); // redirect to home if user not found
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading user details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          User Details
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-600 font-semibold">ID:</label>
            <p className="text-gray-800">{user.id}</p>
          </div>

          <div>
            <label className="block text-gray-600 font-semibold">Name:</label>
            <p className="text-gray-800">{user.name}</p>
          </div>

          <div>
            <label className="block text-gray-600 font-semibold">Username:</label>
            <p className="text-gray-800">{user.username}</p>
          </div>

          <div>
            <label className="block text-gray-600 font-semibold">Email:</label>
            <p className="text-gray-800">{user.email}</p>
          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={() => navigate("/")}
              className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewUser;
