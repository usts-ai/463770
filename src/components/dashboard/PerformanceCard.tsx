import React from 'react';
import { motion } from 'framer-motion';

interface PerformanceCardProps {
  title: string;
  value: number;
  maxValue?: number;
  unit?: string;
  color: string;
  icon: React.ReactNode;
}

const PerformanceCard: React.FC<PerformanceCardProps> = ({
  title,
  value,
  maxValue = 100,
  unit,
  color,
  icon
}) => {
  // Calculer le pourcentage pour l'anneau de progression
  const percentage = (value / maxValue) * 100;
  
  // Calculer les coordonnées pour l'arc SVG
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center"
    >
      <div className="mb-3 text-center">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      </div>
      
      <div className="relative mb-4">
        <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
          {/* Cercle de base (fond gris) */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            stroke="#E5E7EB"
            strokeWidth="8"
            fill="none"
          />
          {/* Cercle de progression */}
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        
        {/* Icône au centre */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-700">
          {icon}
        </div>
        
        {/* Valeur numérique */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8">
          <motion.span
            className="text-2xl font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {value}
            {unit && <span className="text-sm ml-1">{unit}</span>}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};

export default PerformanceCard;
