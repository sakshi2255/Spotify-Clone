import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { makeUnauthPostReq } from "../utils/serverHelper";
import { useCookies } from "react-cookie";

const Signup = () => {
  const [step, setStep] = useState(1);
  const [cookies, setCookie] = useCookies(["token"]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await makeUnauthPostReq("/auth/register", {
        email: formData.email,
        password: formData.password,
        username: formData.username,
        firstname: formData.firstName,
        lastname: formData.lastName,
      });

      if (res.token) {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        setCookie("token", res.token, { path: "/", expires: expiryDate });
        alert("Signup successful!");
        navigate("/home");
      } else if (res.error) {
        alert("Signup failed: " + res.error);
      }
    } catch (err) {
      console.error("Signup error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] text-white">
      <div className="flex flex-col items-center space-y-6 w-[300px]">
        <Icon icon="ri:spotify-fill" width="43" height="43" className="mt-6" />
        <h1 className="text-[28px] text-center font-bold">Sign up to Start Listening</h1>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {step === 1 && (
            <>
              <label className="font-bold text-xs block">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="name@domain.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={nextStep}
                className="w-full h-[46px] bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-full"
              >
                Next
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <label className="font-bold text-xs block">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400"
              />

              <label className="font-bold text-xs block">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400"
              />

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full h-[46px] bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-full"
                >
                  Next
                </button>
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full text-sm text-green-400"
                >
                  Back
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <label className="font-bold text-xs block">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400"
              />

              <label className="font-bold text-xs block">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 rounded bg-[#121212] text-white border border-neutral-400"
              />

              <div className="space-y-2">
                <button
                  type="submit"
                  className="w-full h-[46px] bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-full"
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full text-sm text-green-400"
                >
                  Back
                </button>
              </div>
            </>
          )}
        </form>

        {/* OR Divider */}
        <div className="w-full relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-[#121212] px-2 text-neutral-200 font-medium">OR</span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="space-y-2 w-full">
          <button
            onClick={() => window.location.href = "http://localhost:8080/auth/google"}
            className="w-full h-[40px] flex items-center border border-neutral-400 text-white py-3 rounded-full hover:bg-neutral-800 transition"
          >
            <span className="pl-5">
              <Icon icon="devicon:google" width="20" height="20" />
            </span>
            <span className="flex-1 text-center font-bold text-[15px] pr-4">Continue with Google</span>
          </button>

          <button className="w-full h-[40px] flex items-center border border-neutral-400 text-white py-3 rounded-full hover:bg-neutral-800 transition">
            <span className="pl-5">
              <Icon icon="logos:facebook" width="20" height="20" />
            </span>
            <span className="flex-1 text-center font-bold text-[15px] pr-4">Continue with Facebook</span>
          </button>

          <button className="w-full h-[40px] flex items-center border border-neutral-100 text-white py-3 rounded-full hover:bg-neutral-800 transition">
            <span className="pl-5">
              <Icon icon="ri:apple-fill" width="20" height="20" />
            </span>
            <span className="flex-1 text-center font-bold text-[15px] pr-4">Continue with Apple</span>
          </button>
        </div>

        {/* Already have an account */}
        <p className="text-sm text-neutral-400">
          Already have an account?{" "}
          <Link to="/login" className="text-white underline hover:text-green-500">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
