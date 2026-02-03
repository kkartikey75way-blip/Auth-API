import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Lock } from "lucide-react";

import api from "../api/axios";
import { registerSchema, type RegisterFormData } from "../validations/auth.schema";

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = async (data: RegisterFormData) => {
    await api.post("/auth/register", data);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-500 via-purple-600 to-blue-700">

      <div className="bg-white w-95 p-10 rounded shadow-xl">

        <h2 className="text-center text-2xl font-bold mb-8">
          REGISTER
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />

            <input
              {...register("name")}
              placeholder="Full Name"
              className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded outline-none focus:ring-2 focus:ring-pink-500"
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />

            <input
              {...register("email")}
              placeholder="Email"
              className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded outline-none focus:ring-2 focus:ring-pink-500"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />

            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded outline-none focus:ring-2 focus:ring-pink-500"
            />

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-3 rounded font-semibold hover:bg-pink-600 transition"
          >
            REGISTER
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-pink-500 cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}
