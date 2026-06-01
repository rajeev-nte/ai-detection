import { useContext, useState } from "react"
import { assets } from "../assets/assets"
import { useNavigate, Link } from "react-router-dom"
import { AppContext } from "../context/AppContext"
import axios from "axios"
import { toast } from "react-toastify"
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa"

function Navbar() {

  const navigate = useNavigate()
  const { userData, backendUrl, setUserData, setIsLoggedin } = useContext(AppContext)

  const [isOpen, setIsOpen] = useState(false)   //  Toggle state

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true
      const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if (data.success) {
        navigate('/email-verify')
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true
      const { data } = await axios.post(backendUrl + '/api/auth/logout')
      data.success && setIsLoggedin(false)
      data.success && setUserData(false)
      navigate('/')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="w-full bg-gray-800 p-4 sm:p-6 text-white sm:px-24 sticky top-0 z-50">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1
          alt="logo"
          className="w-28 cursor-pointer"
          onClick={() => navigate('/')}
        >TRUESOURCE</h1>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-6">

          {/* User / Login */}
          {userData ? (
            <div className="w-8 h-8 flex justify-center items-center rounded-full bg-black relative group cursor-pointer">
              {userData.name[0].toUpperCase()}

              <div className="absolute hidden group-hover:block top-0 right-0 z-10 pt-10">
                <ul className="bg-gray-100 text-black text-sm w-40 rounded shadow-lg p-2">

                  {!userData.isAccountVerified &&
                    <li
                      onClick={sendVerificationOtp}
                      className="py-2 px-3 hover:bg-gray-200 cursor-pointer">
                      Verify email
                    </li>
                  }

                  <li
                    onClick={logout}
                    className="py-2 px-3 hover:bg-gray-200 cursor-pointer">
                      Logout
                    </li>
                </ul>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="hidden md:flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 hover:bg-green-100 hover:text-black transition-all">
              Login
              <img src={assets.arrow_icon} alt="" />
            </button>
          )}

          {/*  Mobile Toggle Button */}
          <div className="md:hidden text-2xl cursor-pointer" onClick={toggleMenu}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>

        </div>
      </div>

      {/*  Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-gray-700 rounded-lg p-4 space-y-4 text-center font-medium">

          <Link to="/" onClick={toggleMenu}>
            <div>Home</div>
          </Link>

          <Link to="/about" onClick={() => navigate("/login")}>
            <div>About</div>
          </Link>

          <Link to="/services" onClick={toggleMenu}>
            <div>Services</div>
          </Link>

          <Link to="/contact" onClick={toggleMenu}>
            <div>Contact</div>
          </Link>

          {!userData &&
            <button
              onClick={() => {
                navigate("/login")
                toggleMenu()
              }}
              className="w-full bg-green-500 py-2 rounded mt-2">
              Login
            </button>
          }

        </div>
      )}

    </div>
  )
}

export default Navbar
