import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";
import { Mail, Lock, User, ArrowLeft } from "lucide-react"; 

const Login = () => {
  const Navigate = useNavigate();
  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext);

  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      axios.defaults.withCredentials = true;
      if (state === "Sign Up") {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, { name, email, password });
        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          Navigate("/");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, { email, password });
        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          Navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-[#f8fafc]">
      {/* Back to Home Button */}
      <div 
        onClick={() => Navigate("/")}
        className="absolute left-5 sm:left-10 top-8 flex items-center gap-2 text-emerald-800 cursor-pointer font-medium hover:text-emerald-600 transition-all"
      >
        <ArrowLeft size={18} />
        <span className="hidden sm:block">Back to Home</span>
      </div>

      <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 sm:w-[450px] w-full border border-slate-100">
        
        <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
                {state === "Sign Up" ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-slate-500 text-sm">
                {state === "Sign Up" 
                    ? "Join our truesource community" 
                    : "Login to manage your data"}
            </p>
        </div>

        <form onSubmit={onSubmitHandler} className="space-y-5">
          {state === "Sign Up" && (
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={20} />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all text-slate-700"
                type="text"
                placeholder="Full Name"
                required
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={20} />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all text-slate-700"
              type="email"
              placeholder="Email Address"
              required
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={20} />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all text-slate-700"
              type="password"
              placeholder="Password"
              required
            />
          </div>

          <div className="flex justify-end">
             <p
                onClick={() => Navigate("/reset-password")}
                className="text-xs font-semibold text-emerald-700 cursor-pointer hover:underline"
              >
                Forgot password?
              </p>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-emerald-950 text-white font-bold hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 active:scale-95"
          >
            {state === "Sign Up" ? "Get Started" : "Login"}
          </button>
        </form>

        <div className="mt-8 text-center">
            {state === "Sign Up" ? (
            <p className="text-slate-500 text-sm">
                Already have an account?{" "}
                <span
                onClick={() => setState("Login")}
                className="text-emerald-700 font-bold cursor-pointer hover:text-emerald-500"
                >
                Login
                </span>
            </p>
            ) : (
            <p className="text-slate-500 text-sm">
                Don't have an account?{" "}
                <span
                onClick={() => setState("Sign Up")}
                className="text-emerald-700 font-bold cursor-pointer hover:text-emerald-500"
                >
                Sign Up
                </span>
            </p>
            )}
        </div>

      </div>
      
      {/* Branding Footer */}
      <div className="absolute bottom-10 text-slate-400 text-[10px] tracking-widest uppercase">
          TRUESOURCE • Protect India
      </div>
    </div>
  );
};

export default Login;