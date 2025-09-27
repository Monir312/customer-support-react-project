import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-12 px-6 sm:px-12 md:px-24">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
        <div className=" ticket-system col-span-1">
          <h3 className="text-xl font-bold mb-4 text-white">CS — Ticket System</h3>
          <p className="text-sm leading-relaxed text-justify">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>


        <div className='company ml-4'>
          <h4 className="font-semibold text-white mb-4">Company</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">About Us</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Our Mission</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Contact Sales</a>
            </li>
          </ul>
        </div>


        <div className='Service'>
          <h4 className="font-semibold text-white mb-4">Services</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Products & Services</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Customer Stories</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Download Apps</a>
            </li>
          </ul>
        </div>

        <div className='Information'>
          <h4 className="font-semibold text-white mb-4">Information</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms & Conditions</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">Join Us</a>
            </li>
          </ul>
        </div>

        <div className='Social-Links'>
          <h4 className="font-semibold text-white mb-4">Social Links</h4>
          <ul className="space-y-2">
            <li className="flex items-center">
              <span className="mr-2"><img src="https://i.ibb.co.com/k2rncPBd/Group.png" alt="" /></span>
              <a href="#" className="hover:text-white transition-colors duration-200">@CS — Ticket System</a>
            </li>
            <li className="flex items-center">
              <span className="mr-2 bg-amber-50"><img src="https://i.ibb.co.com/GQ0D71jW/Group-1.png" alt="" /></span>
              <a href="#" className="hover:text-white transition-colors duration-200">@CS — Ticket System</a>
            </li>
            <li className="flex items-center">
              <span className="mr-2"><img src="https://i.ibb.co.com/6RgFb3BM/fi-5968764.png" alt="" /></span>
              <a href="#" className="hover:text-white transition-colors duration-200">@CS — Ticket System</a>
            </li>
            <li className="flex items-center">
              <span className="mr-2 bg-amber-50"><img src="https://i.ibb.co.com/pBPxbSZN/fi-6244710.png" alt="" /></span>
              <a href="mailto:support@cst.com" className="hover:text-white transition-colors duration-200">support@cst.com</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 pt-6 text-center text-sm border-t border-gray-700">
        © 2025 CS — Ticket System. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;