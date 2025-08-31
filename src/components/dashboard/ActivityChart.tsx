import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { statistiquesMensuelles } from '../../data/mockData';

interface ActivityChartProps {
  title: string;
  subtitle?: string;
}

const ActivityChart: React.FC<ActivityChartProps> = ({ title, subtitle }) => {
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');

  const chartData = statistiquesMensuelles;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden h-full"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
            {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          </div>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChartType('area')}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                chartType === 'area' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Courbe
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChartType('bar')}
              className={`px-3 py-1 rounded-md text-sm font-medium ${
                chartType === 'bar' 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Histogramme
            </motion.button>
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'area' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNouveauxClients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorDossiersClos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '0.5rem', 
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    border: 'none'
                  }} 
                  labelFormatter={(label) => `${label} 2025`}
                  formatter={(value, name) => {
                    switch(name) {
                      case 'nouveauxClients':
                        return [`${value} nouveaux clients`, 'Nouveaux clients'];
                      case 'dossiersClos':
                        return [`${value} dossiers`, 'Dossiers clos'];
                      default:
                        return [value, name];
                    }
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="nouveauxClients" 
                  name="Nouveaux clients"
                  stroke="#3B82F6" 
                  fillOpacity={1} 
                  fill="url(#colorNouveauxClients)" 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="dossiersClos" 
                  name="Dossiers clos"
                  stroke="#10B981" 
                  fillOpacity={1}
                  fill="url(#colorDossiersClos)"
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </AreaChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mois" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '0.5rem', 
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    border: 'none'
                  }} 
                  labelFormatter={(label) => `${label} 2025`}
                  formatter={(value, name) => {
                    switch(name) {
                      case 'nouveauxClients':
                        return [`${value} nouveaux clients`, 'Nouveaux clients'];
                      case 'dossiersClos':
                        return [`${value} dossiers`, 'Dossiers clos'];
                      default:
                        return [value, name];
                    }
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '15px' }} />
                <Bar 
                  dataKey="nouveauxClients" 
                  name="Nouveaux clients" 
                  fill="#3B82F6" 
                  radius={[4, 4, 0, 0]} 
                  barSize={20}
                />
                <Bar 
                  dataKey="dossiersClos" 
                  name="Dossiers clos" 
                  fill="#10B981" 
                  radius={[4, 4, 0, 0]} 
                  barSize={20}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityChart;
