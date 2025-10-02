// src/components/UserDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function UserDetails() {
  const { id } = useParams(); // Get user ID from URL
  const [user, setUser] = useState(null); // Store user details
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user details
  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch user data.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;
  if (!user) return null;

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-lg rounded-lg mt-6">
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
     
      <p className="mb-2">
        <span className="font-semibold">Phone:</span> {user.phone}
      </p>
      <p className="mb-2">
        <span className="font-semibold">Website:</span>{" "}
        <a
          href={`http://${user.website}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          {user.website}
        </a>
      </p>
      <p className="mb-2">
        <span className="font-semibold">Address:</span>{" "}
        {user.address.street}, {user.address.suite}, {user.address.city},{" "}
        {user.address.zipcode}
      </p>
      <Link
        to="/"
        className="inline-block mt-4 text-blue-600 hover:underline"
      >
        ← Back to User List
      </Link>
    </div>
  );
}
