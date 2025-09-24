import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Careers
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Press
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Explore</h4>
            <ul>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Countries
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Regions
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Cities
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Help Center
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Contact Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="hover:text-brand-light">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-light">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  {/* Placeholder for social icon */}
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </a>
              <a href="#" className="hover:text-brand-light">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  {/* Placeholder for social icon */}
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>
            &copy;  Travel App. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
