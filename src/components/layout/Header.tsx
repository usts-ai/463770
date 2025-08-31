import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl font-bold text-blue-900 mr-2 flex items-center"
            >
              <svg className="w-8 h-8 mr-2" viewBox="0 0 24 24" fill="none">
                <path 
                  d="M20 7L12 3L4 7V17L12 21L20 17V7Z" 
                  stroke="#002D62" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M12 12L12 21" 
                  stroke="#002D62" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M12 12L20 7" 
                  stroke="#002D62" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M12 12L4 7" 
                  stroke="#002D62" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              LexaConnect
            </motion.div>
            <div className="ml-2 text-sm text-gray-500 hidden md:block">CRM dédié aux avocats</div>
          </motion.div>
          
          {/* Desktop Menu */}
          <motion.nav 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hidden md:flex space-x-8 items-center"
          >
            {['Tableau de bord', 'Clients', 'Dossiers', 'Documents', 'Facturation'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className={`font-medium text-sm hover:text-blue-700 ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
            
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-blue-900 relative">
                <span className="text-sm font-medium">MA</span>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">3</span>
              </button>
            </motion.div>
          </motion.nav>
          
          {/* Mobile Menu Button */}
          <motion.div 
            className="md:hidden"
            whileTap={{ scale: 0.95 }}
          >
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke={isScrolled ? "#1A202C" : "#1A202C"} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {showMobileMenu ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </motion.div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {showMobileMenu && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white shadow-lg"
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex flex-col space-y-4">
              {['Tableau de bord', 'Clients', 'Dossiers', 'Documents', 'Facturation'].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="font-medium text-gray-800 hover:text-blue-700"
                >
                  {item}
                </a>
              ))}
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-gray-100 text-blue-900 flex items-center justify-center mr-3">
                  <span className="text-xs font-medium">MA</span>
                </div>
                <span className="text-gray-800">Mon Compte</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
