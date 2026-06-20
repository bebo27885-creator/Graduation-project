import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Upload as UploadIcon, User, CheckCircle, Loader2 } from 'lucide-react'; 
import { supabase } from '../services/supabase';

const Upload = () => {
  const [patientData, setPatientData] = useState({
    full_name: '',
    age: '',
    gender: 'Male', 
    phone: '' 
  });
  
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [prediction, setPrediction] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPrediction(null);
      // حفظ مؤقت للمعاينة
      const tempUrl = URL.createObjectURL(selectedFile);
      sessionStorage.setItem('last_uploaded_image', tempUrl);
    }
  };

  const handleUpload = async () => {
    // 1. التحقق من البيانات الأساسية
    if (!/^[0-9]{11}$/.test(patientData.phone)) {
      alert("Error: Phone number must be 11 digits.");
      return;
    }
    
    if (!file || !patientData.full_name) {
      alert("Please enter patient name and select a file.");
      return;
    }

    setUploading(true);
    setPrediction(null);

    try {
      // جلب بيانات المستخدم اللي مسجل دخول حالياً (الدكتور أو المريض)
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        alert("Please login first to upload scans.");
        setUploading(false);
        return;
      }

      // 2. رفع الصورة لـ Storage (Bucket: patient-scans)
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('patient-scans')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('patient-scans')
        .getPublicUrl(fileName);
      
      const publicUrl = urlData.publicUrl;

      // 3. إرسال البيانات للـ FastAPI (Backend AI)
      const formData = new FormData();
      formData.append('file', file);
      formData.append('full_name', patientData.full_name);
      formData.append('age', patientData.age);
      formData.append('gender', patientData.gender); 
      formData.append('phone', patientData.phone);
      formData.append('image_url', publicUrl);

      const response = await fetch('http://localhost:8000/patients/upload', {
        method: 'POST',
        body: formData,
      });

      const resData = await response.json();

      if (response.ok && resData.status === "success") {
        setPrediction(resData.prediction); 

        // 4. استخراج البيانات بدقة للحفظ في الداتابيز
        // أ- استخراج رقم الدرجة (0, 1, 2, 3, 4) من النص
        const resultMatch = resData.prediction.match(/\d+/);
        const resultVal = resultMatch ? parseInt(resultMatch[0]) : 0;

        // ب- استخراج الـ Confidence (بندور على أي نسبة مئوية أو رقم عشري في الرد)
        const confidenceVal = resData.confidence || 
                            parseFloat(resData.prediction.match(/[\d.]+/g)?.[1]) || 
                            0.95; // قيمة افتراضية لو ملقيناش رقم

        // ج- الحفظ الفعلي في جدول analysis_history باستخدام ID المستخدم الحالي
        const { error: insertError } = await supabase
          .from('analysis_history')
          .insert([{
            patient_id: Number(resData.patient_id) || 30, 
            doctor_id: user.id,   // هنا بيسحب الـ UUID بتاع الشخص اللي مسجل دخول دلوقتى
            image_path: publicUrl,
            result: resultVal,
            confidence: confidenceVal,
            analysis_date: new Date().toISOString()
          }]);

        if (insertError) {
          console.error("Insert Error:", insertError);
          alert("Database Save Error: " + insertError.message);
        } else {
          alert("Success! Analysis saved to your account.");
        }

      } else {
        alert("AI Analysis Failed: " + (resData.detail || "Server Error"));
      }
    } catch (error: any) {
      alert("Critical Error: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Layout>
      <div className="p-8 max-w-6xl mx-auto">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-3xl font-bold text-slate-900">New Knee Analysis</h2>
          <p className="text-slate-500 mt-2">Enter details and upload X-ray scans for AI analysis.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Demographic Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800">
                <User className="w-5 h-5 text-blue-600" /> Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="p-3 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={patientData.full_name}
                  onChange={(e) => setPatientData({...patientData, full_name: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Phone Number (11 digits)"
                  className="p-3 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={patientData.phone}
                  onChange={(e) => setPatientData({...patientData, phone: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Age"
                  className="p-3 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={patientData.age}
                  onChange={(e) => setPatientData({...patientData, age: e.target.value})}
                />
                <select 
                  className="p-3 border border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
                  value={patientData.gender}
                  onChange={(e) => setPatientData({...patientData, gender: e.target.value})}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            {/* Upload Area */}
            <div className="bg-blue-50 border-2 border-dashed border-blue-200 p-12 rounded-3xl text-center">
              <UploadIcon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {file ? file.name : "Select X-ray Scan"}
              </h3>
              <input type="file" id="fileInput" className="hidden" onChange={handleFileChange} />
              <div className="flex justify-center gap-4 mt-4">
                <button onClick={() => document.getElementById('fileInput')?.click()} className="bg-white text-slate-900 px-6 py-2.5 rounded-xl font-medium border hover:bg-slate-50 transition">Browse</button>
                <button 
                  onClick={handleUpload} 
                  disabled={uploading || !file} 
                  className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 transition shadow-lg shadow-blue-200 flex items-center gap-2"
                >
                  {uploading ? <><Loader2 className="animate-spin h-5 w-5" /> Analyzing...</> : "Analyze Now"}
                </button>
              </div>
            </div>

            {/* Result Feedback */}
            {prediction && (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl shadow-sm animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-2 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-emerald-900 font-bold text-lg">AI Diagnosis Ready</h4>
                    <p className="text-emerald-700 text-xl font-medium mt-1">{prediction}</p>
                    <p className="text-emerald-600 text-sm mt-1">Result has been saved to your history.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Upload;