import React from 'react';
import { motion } from 'framer-motion';
import { dossiersRecents, clientsRecents } from '../../data/mockData';

interface RecentCasesProps {
  title: string;
}

const RecentCases: React.FC<RecentCasesProps> = ({ title }) => {
  // Fonction pour récupérer le nom du client à partir de son ID
  const getClientName = (clientId: string) => {
    const client = clientsRecents.find(client => client.id === clientId);
    return client ? `${client.prenom} ${client.nom}` : 'Client inconnu';
  };
  
  // Fonction pour déterminer la couleur en fonction du statut
  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'Nouveau':
        return 'bg-blue-100 text-blue-800';
      case 'En cours':
        return 'bg-yellow-100 text-yellow-800';
      case 'En attente':
        return 'bg-orange-100 text-orange-800';
      case 'Terminé':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Fonction pour déterminer la couleur en fonction de la priorité
  const getPriorityColor = (priorite: string) => {
    switch (priorite) {
      case 'Élevée':
        return 'text-red-500';
      case 'Moyenne':
        return 'text-yellow-500';
      case 'Faible':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(new Date(dateString));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden h-full"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors flex items-center"
          >
            <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Nouveau dossier
          </motion.button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dossier</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progression</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MAJ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dossiersRecents.map((dossier, index) => (
                <motion.tr
                  key={dossier.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index, duration: 0.3 }}
                  whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.5)' }}
                  className="hover:bg-gray-50 cursor-pointer"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center">
                      <div className={`mr-3 w-2 h-2 rounded-full ${getPriorityColor(dossier.priorite)}`}></div>
                      <div>
                        <div className="font-medium text-gray-900">{dossier.titre}</div>
                        <div className="text-xs text-gray-500 mt-1">{dossier.documents} documents</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm text-gray-700">{getClientName(dossier.clientId)}</div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(dossier.statut)}`}>
                      {dossier.statut}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="relative w-32 h-2 bg-gray-200 rounded-full">
                      <div 
                        className={`absolute top-0 left-0 h-2 rounded-full ${
                          dossier.progression >= 100 
                            ? 'bg-green-500' 
                            : dossier.progression > 50 
                              ? 'bg-blue-500' 
                              : 'bg-yellow-500'
                        }`}
                        style={{ width: `${dossier.progression}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1 text-right">{dossier.progression}%</div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500">
                    {formatDate(dossier.dateMiseAJour)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-5 flex justify-center"
        >
          <button className="text-blue-600 text-sm font-medium flex items-center">
            <span>Voir tous les dossiers</span>
            <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default RecentCases;
