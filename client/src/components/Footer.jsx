import { Link } from "react-router-dom"
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaFacebookF } from "react-icons/fa"

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 w-full mt-14 ">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-24 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">MyStore</h2>
          <p className="text-sm">
            Your one-stop shop for quality products at the best prices.
            We provide trusted and fast delivery services.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-green-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-green-400">About</Link></li>
            <li><Link to="/products" className="hover:text-green-400">Products</Link></li>
            <li><Link to="/contact" className="hover:text-green-400">Contact</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Shipping Info</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <p className="text-sm">Email: support@mystore.com</p>
          <p className="text-sm mb-4">Phone: +91 6299512125</p>

          <div className="flex gap-4 text-xl">

  <a 
    href="https://www.instagram.com/gramin_hyacinth_craft/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="hover:text-green-400 transition"
  >
    <FaInstagram />
  </a>

  <a 
    href="https://twitter.com/yourusername" 
    target="_blank" 
    rel="noopener noreferrer"
    className="hover:text-green-400 transition"
  >
    <FaTwitter />
  </a>

  <a 
    href="https://www.linkedin.com/in/krishna-kumar-singh-682010361/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="hover:text-green-400 transition"
  >
    <FaLinkedin />
  </a>

  <a 
    href="https://linkedin.com/in/yourusername" 
    target="_blank" 
    rel="noopener noreferrer"
    className="hover:text-green-400 transition"
  >
    <FaFacebook />
  </a>

</div>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} MyStore. All Rights Reserved.
      </div>

    </footer>
  )
}

export default Footer
