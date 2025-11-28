import React, { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { makeUnauthPostReq } from "../utils/serverHelper";

const Login = () => {
  const [cookies, setCookie] = useCookies(["token"]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await makeUnauthPostReq("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      if (res.token) {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        setCookie("token", res.token, { path: "/", expires: expiryDate });
        alert("Login successful!");
        navigate("/home");
      } else if (res.error) {
        alert("Login failed: " + res.error);
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-neutral-800 to-black text-white">
      <div className="bg-[#121212] p-9 rounded-md w-[723px] mt-[30px] h-[730px] shadow-lg">
        <div className="flex flex-col items-center space-y-2">
          <Icon icon="ri:spotify-fill" width="43" height="43" className="mt-[-10px]" />
          <h1 className="text-[31px] font-bold">Log in to Spotify</h1>
          <br />
          <div className="space-y-2 w-[317px] h-[220px]">
            {["google", "facebook", "apple"].map((platform) => (
              <button
                key={platform}
                onClick={
                  platform === "google"
                    ? () => window.location.href = "http://localhost:8080/auth/google"
                    : undefined
                }
                className="w-full h-[47px] flex items-center border border-neutral-400 text-white py-3 rounded-full hover:bg-neutral-800 transition"
              >
                <span className="pl-8">
                  <Icon
                    icon={
                      platform === "google"
                        ? "devicon:google"
                        : platform === "facebook"
                        ? "logos:facebook"
                        : "ri:apple-fill"
                    }
                    width="20"
                    height="20"
                  />
                </span>
                <span className="flex-1 text-center font-bold text-[16px] pr-4">
                  Continue with {platform.charAt(0).toUpperCase() + platform.slice(1)}
                </span>
              </button>
            ))}
            <button className="w-full h-[47px] flex items-center border border-neutral-400 text-white py-3 rounded-full hover:bg-neutral-800 transition">
              <span className="flex-1 text-center font-bold text-[16px] pl-4">
                Continue with Phone number
              </span>
            </button>
          </div>
          <br />
          <div className="border-t border-neutral-700 w-[500px] my-4" />
          <br />
          <form onSubmit={handleSubmit}>
            <div className="w-80">
              <label className="font-bold text-xs block mb-1">Email Address</label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="name@domain.com"
              />
              <br />
              <label className="font-bold text-xs block mb-1 mt-3">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="password"
              />
            </div>
            <br />
            <button
              type="submit"
              className="w-80 h-[50px] bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-full transition"
            >
              Continue
            </button>
          </form>
          <br />
          <p className="text-sm text-neutral-400 mt-6">
            Don't have an account?{" "}
            <a href="http://localhost:5173/signup" className="text-white underline hover:text-green-500">
              Signup here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
