import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const InfoById = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const API = "https://to-dos-api.softclub.tj";

  async function fetchDataById(id) {
    try {
      const response = await fetch(`${API}/api/to-dos/${id}`);
      const result = await response.json();
      setUser(result.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchDataById(id);
  }, [id]);

  if (!user) return <p className="text-white text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-800 text-white p-6 flex justify-center">
      <div className="max-w-5xl w-full bg-slate-800/80 border border-sky-600 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">
          {user.name}
        </h2>
        <p className="text-gray-300 mt-2">{user.description}</p>
        <div className="mt-2">
          {user.isCompleted ? (
            <span className="bg-emerald-500/80 px-3 py-1 rounded-lg text-sm font-semibold shadow-sm">
              Active
            </span>
          ) : (
            <span className="bg-red-500/80 px-3 py-1 rounded-lg text-sm font-semibold shadow-sm">
              Inactive
            </span>
          )}
        </div>
        {user.images && user.images.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
            {user.images.map((image) => (
              <div
                key={image.id}
                className="relative group rounded-xl overflow-hidden shadow-lg w-[500px] h-[300px] hover:scale-105 transition-transform"
              >
                <img
                  src={`${API}/images/${image.imageName}`}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
        {!user.images || user.images.length === 0 && (
          <p className="text-gray-400 mt-4 text-center">No images available</p>
        )}
      </div>
    </div>
  );
};

export default InfoById;
