import Image from "next/image";
import { Facebook, Instagram, Youtube, Linkedin, Mail } from "lucide-react"; // Importing icons for social media and email

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Logo and Company Description */}
          <div className="flex flex-col items-start">
            <div className="mb-4">
              {/* Assuming you have a logo image, replace with your actual logo path */}
              <Image
                src="/images/logo.jpg" // Placeholder path, replace with your logo
                alt="Elora Gems Logo"
                width={150}
                height={40}
              />
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Elora Gems – Your Premier Destination for Exquisite Natural Gemstones. We have been in the Natural Gemstone business for more than 40 years. Elora Gems deals with all quality Precious and Semi Precious Gemstones.
            </p>
            <div className="flex w-full">
              <input
                type="email"
                placeholder="Your Email Address"
                className="flex-1 p-3 rounded-l-md bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <button className="bg-red-600 text-white p-3 rounded-r-md hover:bg-red-700 transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>

          {/* Column 2: Help Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 border-b border-red-600 pb-2">HELP</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Return Policy</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Support Policy</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Payment</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Gold Rate</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: My Account Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 border-b border-red-600 pb-2">MY ACCOUNT</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Login</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Order History</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">My Wishlist</a></li>
              <li><a href="#" className="hover:text-red-400 transition-colors duration-200">Track Order</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 border-b border-red-600 pb-2">CONTACT INFO</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Address:</strong><br />28, 7th Street, Tatabad, Coimbatore, Tamil Nadu - 641012, India.</p>
              <p><strong>Phone:</strong><br />+91 7264 999 000</p>
              <p><strong>Email:</strong><br /><a href="mailto:eloragems@gmail.com" className="hover:text-red-400 transition-colors duration-200">eloragems@gmail.com</a></p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Social Media, Payment, and Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm">
          <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Elora Gems. All rights reserved.</p>

          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 bg-gray-800 p-2 rounded-full">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 bg-gray-800 p-2 rounded-full">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 bg-gray-800 p-2 rounded-full">
              <Youtube size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 bg-gray-800 p-2 rounded-full">
              <Linkedin size={20} />
            </a>
            <a href="mailto:eloragems@gmail.com" className="text-gray-400 hover:text-white transition-colors duration-200 bg-gray-800 p-2 rounded-full">
              <Mail size={20} />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {/* Payment Icons - Use Image component for each, replace src with actual paths */}
            <Image src="/images/icons.png" alt="Visa" width={400} height={100} />
          </div>
        </div>
      </div>
    </footer>
  );
}
