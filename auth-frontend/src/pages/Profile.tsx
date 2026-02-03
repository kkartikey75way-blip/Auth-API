import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserCircle, LogOut } from "lucide-react";

import api from "../api/axios";
import { type User } from "../types/user.types";

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get<{ data: User }>("/users/me")
      .then((res) => setUser(res.data.data))
      .catch(() => navigate("/"));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-500 via-purple-600 to-blue-700">

      <div className="bg-white w-95 p-10 rounded shadow-xl text-center">

        <h2 className="text-2xl font-bold mb-6">PROFILE</h2>

        {/* Avatar */}
        <div className="flex justify-center mb-4">
          {user?.picture ? (
            <img
              src={user.picture}
              alt="avatar"
              className="w-24 h-24 rounded-full shadow-lg"
            />
          ) : (
            <UserCircle size={90} className="text-gray-400" />
          )}
        </div>

        {/* User Info */}
        <div className="space-y-2 mb-6">
          <p className="text-lg font-semibold">
            {user?.name ?? "User"}
          </p>

          <p className="text-gray-500">
            {user?.email}
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full bg-pink-500 text-white py-3 rounded font-semibold hover:bg-pink-600 transition flex items-center justify-center gap-2"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </div>
  );
}
