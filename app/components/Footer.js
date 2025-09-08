function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid text-center md:text-left grid-cols-1 md:grid-cols-4 gap-8">
        <div className="pt-8">
          <h3 className="text-xl font-bold mb-4">Our Story</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>FAQs</li>
            <li>Contact us</li>
          </ul>
        </div>
        <div className="border-t border-gray-700 md:border-none pt-8">
          <h3 className="text-lg font-bold mb-4">Car Wash Partners</h3>
          <p>How it works</p>
          <p>Request information</p>
          <p>Partner Portal</p>
        </div>
        <div className="border-t border-gray-700 md:border-none pt-8">
          <h3 className="text-lg font-bold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Cookie policy</li>
          </ul>
        </div>
        <div className="border-t border-gray-700 md:border-none pt-8">
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>Book now</li>
            <li>Locations</li>
            <li>Sign up for free</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-700">
        <div className="flex flex-col-reverse gap-5 md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center">
          <p className="text-gray-400">© 2025 spongee UK Ltd. All rights reserved</p>
          
          <div className="flex space-x-6">
            {/* Facebook */}
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            
            {/* TikTok */}
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
            
            {/* Instagram */}
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 20.25c-2.13 0-3.862-1.73-3.862-3.862V7.613c0-2.13 1.73-3.862 3.862-3.862h7.102c2.13 0 3.862 1.73 3.862 3.862v8.775c0 2.13-1.73 3.862-3.862 3.862H8.449z"/>
                <path d="M12.017 7.075a4.924 4.924 0 1 0 0 9.849 4.924 4.924 0 0 0 0-9.849zm0 8.109a3.184 3.184 0 1 1 0-6.369 3.184 3.184 0 0 1 0 6.369z"/>
                <circle cx="16.883" cy="7.125" r="1.15"/>
              </svg>
            </a>
            
            {/* LinkedIn */}
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;