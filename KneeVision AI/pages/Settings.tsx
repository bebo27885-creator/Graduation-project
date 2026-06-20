import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { User, Bell, Server, Save, Loader2 } from 'lucide-react';
import { supabase } from '../services/supabase'; // تأكد من مسار ملف supabase الخاص بك

const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [doctor, setDoctor] = useState({
    full_name: '',
    specialization: '',
    license_number: ''
  });

  // جلب بيانات الدكتور من الجدول
  useEffect(() => {
    const fetchDoctor = async () => {
      const { data, error } = await supabase
        .from('doctors')
        .select('full_name, specialization, license_number')
        .eq('id', 1) // استبدل 1 بالـ ID الصحيح
        .single();
      
      if (data) setDoctor(data);
    };
    fetchDoctor();
  }, []);

  // دالة حفظ التغييرات
  const handleSave = async () => {
    setLoading(true);
    const { error } = await supabase
      .from('doctors')
      .update({
        full_name: doctor.full_name,
        specialization: doctor.specialization,
        license_number: doctor.license_number
      })
      .eq('id', 1);

    setLoading(false);
    if (error) alert("Error: " + error.message);
    else alert("Settings saved successfully!");
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">System Settings</h1>
        
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><User size={24} /></div>
              <h2 className="text-lg font-bold text-slate-900">Profile Settings</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  value={doctor.full_name} 
                  onChange={(e) => setDoctor({...doctor, full_name: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Specialty</label>
                <input 
                  type="text" 
                  value={doctor.specialization} 
                  onChange={(e) => setDoctor({...doctor, specialization: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">License Number</label>
                <input 
                  type="text" 
                  value={doctor.license_number} 
                  disabled
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-slate-50" 
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button 
              onClick={handleSave}
              disabled={loading}
              className="px-6 py-2.5 bg-blue-600 rounded-xl text-white font-medium hover:bg-blue-700 flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;