function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Our Story</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Mission</li>
            <li>Values</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Contact Us</h3>
          <p>Email:hello@spongee.co.uk</p>
          <p>phone:0207 1234 567</p>
          <p>Address: 123 Wash Street, London, UK</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Cookie policy</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>Blog</li>
            <li>Careers</li>
            <li>FAQs</li>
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