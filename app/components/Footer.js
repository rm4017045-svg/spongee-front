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
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
        <p>© 2025 Spongee UK Ltd.All rights reserved</p>
      </div>
    </footer>
  );
}

export default Footer;