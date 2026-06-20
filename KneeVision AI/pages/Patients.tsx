import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Search, Filter, MoreHorizontal, FileText, Activity, Phone, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// استيراد عميل سوبابيز - تأكد أن المسار صحيح في مشروعك
import { supabase } from '../services/supabase'; 

const Patients: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState<any[]>([]); // لتخزين بيانات المرضى الحقيقية
  const [loading, setLoading] = useState(true);

  // 1. دالة جلب البيانات من Supabase
  const fetchPatients = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .order('created_at', { ascending: false }); // ترتيب الحالات من الأحدث

      if (error) throw error;
      setPatients(data || []);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // 2. تصفية البيانات بناءً على البحث (الاسم أو التليفون)
  const filteredPatients = patients.filter(patient => 
    (patient.full_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (patient.phone?.includes(searchTerm))
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Patient Directory</h1>
            <p className="text-slate-500">Manage patient records and view diagnostic history from Supabase</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={fetchPatients}
              className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg shadow-sm hover:bg-slate-50 font-medium flex items-center gap-2"
            >
              Refresh
            </button>
            <button 
              onClick={() => navigate('/upload')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 font-medium"
            >
              New Analysis
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <input 
            type="text" 
            placeholder="Search by name or phone number..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none shadow-sm text-slate-900"
          />
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4 font-semibold">Patient Name</th>
                  <th className="px-6 py-4 font-semibold">Contact (Phone)</th>
                  <th className="px-6 py-4 font-semibold">Age / Gender</th>
                  <th className="px-6 py-4 font-semibold text-blue-600">AI Diagnosis Result</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan={5} className="p-12 text-center text-slate-500">Fetching records from database...</td></tr>
                ) : filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-100">
                          {patient.full_name ? patient.full_name[0].toUpperCase() : <User size={16}/>}
                        </div>
                        <span className="font-medium text-slate-900">{patient.full_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium flex items-center gap-2">
                      <Phone size={14} className="text-slate-400" />
                      {patient.phone || 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{patient.age} / {patient.gender}</td>
                    <td className="px-6 py-4">
                      {patient.ai_result ? (
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
                            <Activity size={12} className="mr-1.5" />
                            {patient.ai_result}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs italic">No Diagnosis Yet</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                          onClick={() => navigate('/analysis')}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Detailed Analysis"
                         >
                           <Activity size={18} />
                         </button>
                         <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="Medical Records">
                           <FileText size={18} />
                         </button>
                         <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors" title="More Options">
                           <MoreHorizontal size={18} />
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {!loading && filteredPatients.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              No patient records found in the database.
            </div>
          )}
          
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-sm text-slate-500">
            <span>Showing {filteredPatients.length} analysis records</span>
            <div className="text-xs text-slate-400 italic font-mono">
              Last synced: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Patients;