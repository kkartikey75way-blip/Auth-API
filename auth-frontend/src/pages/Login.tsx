import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock } from "lucide-react";

import api from "../api/axios";
import { loginSchema, type LoginFormData } from "../validations/auth.schema";

export default function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginFormData) => {
    const res = await api.post("/auth/login", data);
    localStorage.setItem("token", res.data.data.token);
    navigate("/profile");
  };

  const handleGoogle = async (credential: string) => {
    const res = await api.post("/auth/google", {
      idToken: credential
    });

    localStorage.setItem("token", res.data.data.token);
    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-pink-500 via-purple-600 to-blue-700">

      <div className="bg-white w-95 p-10 rounded shadow-xl">

        <h2 className="text-center text-2xl font-bold mb-8">LOGIN</h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          {/* Email Input */}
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

          {/* Password Input */}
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

          {/* Remember Me */}
          <label className="flex items-center text-sm text-gray-600">
            <input type="checkbox" className="mr-2 accent-pink-500" />
            Remember me
          </label>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-3 rounded font-semibold hover:bg-pink-600 transition"
          >
            LOGIN
          </button>

        </form>

        {/* Divider */}
        <p className="text-center text-gray-400 my-6">
          Or login with
        </p>

        {/* Social Buttons */}
        <div className="flex gap-4 justify-center">

          <button className="border px-6 py-2 rounded flex items-center gap-2 hover:bg-gray-50">
            <span className="text-blue-600 font-bold">f</span>
            Facebook
          </button>

          <div className="border px-6 py-2 rounded flex items-center justify-center hover:bg-gray-50">
            <GoogleLogin
              onSuccess={(cred) => handleGoogle(cred.credential!)}
            />
          </div>

        </div>

        {/* Signup */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Not a member?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-pink-500 cursor-pointer"
          >
            Sign up now
          </span>
        </p>

      </div>
    </div>
  );
}
