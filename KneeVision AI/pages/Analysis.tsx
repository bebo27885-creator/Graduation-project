import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Loader2, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { supabase } from '../services/supabase';

const Analysis: React.FC = () => {
  const navigate = useNavigate();
  const [patient, setPatient] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tempImageUrl, setTempImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchLatest = async () => {
      try {
        // جلب آخر مريض تم تسجيله من الداتابيز
        const { data } = await supabase
          .from('patients')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1)
          .single();
        
        if (data) {
          setPatient(data);
          // خدعة: بنحاول نجيب الصورة اللي اترفعت في الجلسة الحالية من الـ SessionStorage
          const savedImage = sessionStorage.getItem('last_uploaded_image');
          if (savedImage) {
            setTempImageUrl(savedImage);
          }
        }
      } finally {
        setLoading(false);
      }
    };
    fetchLatest();
  }, []);

  const parseResult = () => {
    // استخدمنا ai_result بدل ai_diagnosis لأن ده اسم العمود في الداتابيز عندك
    const text = patient?.ai_result || "";
    if (!text) return { grade: "N/A", conf: "0%", desc: "Waiting for AI..." };

    const gradeMatch = text.match(/\d/); 
    const grade = gradeMatch ? `Grade ${gradeMatch[0]}` : "N/A";
    
    const confMatch = text.match(/\d+(\.\d+)?%/);
    const conf = confMatch ? confMatch[0] : "0%";

    // ترجمة النتيجة للعربي أو الإنجليزي بناءً على النص
    let desc = "Analysis Complete";
    if (text.includes('متوسطة')) desc = "Moderate Osteoarthritis";
    if (text.includes('خفيفة')) desc = "Mild Osteoarthritis";
    if (text.includes('شديدة')) desc = "Severe Osteoarthritis";

    return { grade, conf, desc };
  };

  const res = parseResult();

  if (loading) return <Layout><div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-blue-600" /></div></Layout>;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 flex flex-col lg:flex-row gap-8">
        {/* معلومات المريض */}
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-2xl font-black mb-4">
              {patient?.full_name?.charAt(0) || 'P'}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{patient?.full_name}</h3>
            <p className="text-sm text-slate-500 mb-4">Patient ID: #{patient?.id}</p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50 text-sm">
              <div><span className="block text-slate-400 text-xs">Age</span>{patient?.age} yrs</div>
              <div><span className="block text-slate-400 text-xs">Sex</span>{patient?.gender}</div>
            </div>
          </div>
        </div>

        {/* عرض الصورة - الحل المعدل */}
        <div className="flex-1 bg-slate-950 rounded-[2.5rem] h-[600px] flex items-center justify-center relative overflow-hidden border-8 border-white shadow-2xl">
          {tempImageUrl ? (
            <img src={tempImageUrl} className="max-h-full object-contain" alt="Scan Result" />
          ) : (
            <div className="text-center p-10">
              <ImageIcon size={48} className="text-slate-700 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg">Image Display</h4>
              <p className="text-slate-500 text-sm mt-2">
                Showing result for: {patient?.full_name}
              </p>
            </div>
          )}
        </div>

        {/* النتيجة النهائية */}
        <div className="w-full lg:w-80 space-y-6 text-center">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">AI Diagnosis</span>
            <div className="text-7xl font-black text-slate-900 my-6">{res.grade}</div>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">{res.desc}</p>
            
            <div className="mt-8 pt-8 border-t border-slate-50">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase mb-3">
                <span>Confidence</span>
                <span className="text-blue-600">{res.conf}</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-1000 shadow-[0_0_12px_rgba(37,99,235,0.4)]" 
                  style={{ width: res.conf }}
                ></div>
              </div>
            </div>
          </div>
          
          <button onClick={() => navigate('/upload')} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-black transition-all transform active:scale-95">
            START NEW ANALYSIS
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Analysis;