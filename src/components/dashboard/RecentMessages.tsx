import React from 'react';
import { motion } from 'framer-motion';
import { messagesRecents } from '../../data/mockData';

interface RecentMessagesProps {
  title: string;
}

const RecentMessages: React.FC<RecentMessagesProps> = ({ title }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    
    if (date.toDateString() === today.toDateString()) {
      return new Intl.DateTimeFormat('fr-FR', {
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } else {
      return new Intl.DateTimeFormat('fr-FR', {
        day: '2-digit',
        month: 'short'
      }).format(date);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden h-full"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
          >
            Voir tous
          </motion.button>
        </div>
        
        <div className="space-y-4">
          {messagesRecents.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.3 }}
              whileHover={{ y: -2, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              className={`p-4 rounded-lg transition-all duration-200 border ${message.lu ? 'border-gray-100' : 'border-blue-200 bg-blue-50'}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`relative w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0`}>
                  <span>{message.expediteur.charAt(0)}</span>
                  {!message.lu && (
                    <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h3 className={`font-medium text-sm ${message.lu ? 'text-gray-700' : 'text-gray-900'}`}>
                      {message.expediteur}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {formatDate(message.dateReception)}
                    </span>
                  </div>
                  <p className={`text-sm mt-1 ${message.lu ? 'text-gray-500' : 'text-gray-700 font-medium'}`}>
                    {message.sujet}
                  </p>
                  <p className="text-xs mt-1 text-gray-500 truncate">
                    {message.apercu}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-5 flex justify-center"
        >
          <button className="text-blue-600 text-sm font-medium flex items-center">
            <span>Voir tous les messages</span>
            <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default RecentMessages;
