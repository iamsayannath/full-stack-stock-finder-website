import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="h-[70px] relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-20 bg-white text-gray-700 shadow-[0px_4px_25px_0px_#0000000D] transition-all">

      <Link to="/" className="text-green-600 text-2xl">
        Stock Finder
      </Link>

      <ul className="md:flex hidden items-center gap-10">
        <li><Link className="hover:text-gray-500/80 transition" to="/">All Stock</Link></li>
        <li><Link className="hover:text-gray-500/80 transition" to="#">About</Link></li>

      </ul>
    </nav>

  );
};

export default Navbar;