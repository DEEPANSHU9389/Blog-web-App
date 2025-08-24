import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 py-6 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} MyBlogApp. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link to="/about" className="hover:text-gray-900 text-sm">
            About
          </Link>
          <Link to="/privacy" className="hover:text-gray-900 text-sm">
            Privacy
          </Link>
          <Link to="/contact" className="hover:text-gray-900 text-sm">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
