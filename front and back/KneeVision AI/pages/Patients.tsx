import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Search, Filter, MoreHorizontal, Eye, FileText, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock Patient Data
const MOCK_PATIENTS = [
  { id: '4829-921', name: 'John Smith', age: 58, gender: 'M', lastVisit: '2024-03-10', status: 'Critical', diagnosis: 'Osteoarthritis Grade 3' },
  { id: '9321-002', name: 'Sarah Johnson', age: 45, gender: 'F', lastVisit: '2024-03-08', status: 'Normal', diagnosis: 'No significant abnormalities' },
  { id: '1293-883', name: 'Michael Chen', age: 62, gender: 'M', lastVisit: '2024-03-05', status: 'Attention', diagnosis: 'Mild Joint Space Narrowing' },
  { id: '5543-221', name: 'Emily Davis', age: 34, gender: 'F', lastVisit: '2024-03-01', status: 'Normal', diagnosis: 'Healthy' },
  { id: '7782-119', name: 'Robert Wilson', age: 71, gender: 'M', lastVisit: '2024-02-28', status: 'Critical', diagnosis: 'Severe Cartilage Loss' },
  { id: '3321-445', name: 'Jessica Taylor', age: 29, gender: 'F', lastVisit: '2024-02-25', status: 'Normal', diagnosis: 'Healthy' },
];

const Patients: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = MOCK_PATIENTS.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.includes(searchTerm)
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Patient Directory</h1>
            <p className="text-slate-500">Manage patient records and view diagnostic history</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-sm hover:bg-slate-50 font-medium flex items-center gap-2">
              <Filter size={18} />
              Filters
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 font-medium">
              Add Patient
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <input 
            type="text" 
            placeholder="Search by name or ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none shadow-sm"
          />
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4 font-semibold">Patient Name</th>
                  <th className="px-6 py-4 font-semibold">ID Number</th>
                  <th className="px-6 py-4 font-semibold">Age / Gender</th>
                  <th className="px-6 py-4 font-semibold">Last Diagnosis</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-sm">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-medium text-slate-900">{patient.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-mono text-sm">{patient.id}</td>
                    <td className="px-6 py-4 text-slate-700">{patient.age} / {patient.gender}</td>
                    <td className="px-6 py-4 text-slate-700 max-w-xs truncate">{patient.diagnosis}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${patient.status === 'Critical' ? 'bg-red-100 text-red-800' : 
                          patient.status === 'Attention' ? 'bg-amber-100 text-amber-800' : 
                          'bg-emerald-100 text-emerald-800'
                        }
                      `}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                          onClick={() => navigate('/analysis')}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Analysis"
                         >
                           <Activity size={18} />
                         </button>
                         <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Medical Records">
                           <FileText size={18} />
                         </button>
                         <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="More">
                           <MoreHorizontal size={18} />
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredPatients.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              No patients found matching your search.
            </div>
          )}
          
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-sm text-slate-500">
            <span>Showing {filteredPatients.length} of {MOCK_PATIENTS.length} patients</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-slate-300 rounded hover:bg-white disabled:opacity-50" disabled>Previous</button>
              <button className="px-3 py-1 border border-slate-300 rounded hover:bg-white">Next</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Patients;