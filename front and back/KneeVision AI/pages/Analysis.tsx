import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { 
  Download, 
  RotateCcw, 
  Layers, 
  Eye, 
  Wand2, 
  Maximize2,
  AlertTriangle,
  Loader2,
  Send
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { editMedicalImage } from '../services/geminiService';

// Mock Data
const MOCK_PROBABILITIES = [
  { name: 'Grade 0', prob: 5 },
  { name: 'Grade 1', prob: 12 },
  { name: 'Grade 2', prob: 25 },
  { name: 'Grade 3', prob: 55 },
  { name: 'Grade 4', prob: 3 },
];

const Analysis: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialImage = location.state?.uploadedImage || 'https://picsum.photos/800/800'; // Fallback
  
  const [currentImage, setCurrentImage] = useState<string>(initialImage);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showMask, setShowMask] = useState(false);
  
  // Gemini Editing State
  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Convert image URL to base64 for Gemini
  const urlToBase64 = async (url: string): Promise<string> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleEditImage = async () => {
    if (!editPrompt.trim()) return;

    setIsEditing(true);
    setEditError(null);

    try {
      const base64 = await urlToBase64(currentImage);
      const result = await editMedicalImage(base64, editPrompt);
      if (result) {
        setCurrentImage(result);
        setEditPrompt('');
      } else {
        setEditError("Failed to generate image. Please try again.");
      }
    } catch (err) {
        console.error(err)
      setEditError("An error occurred while communicating with AI.");
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Patient Info & History */}
        <div className="w-full lg:w-80 flex flex-col gap-6 flex-shrink-0 overflow-y-auto">
          {/* Patient Card */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-lg">
                JS
              </div>
              <div>
                <h3 className="font-bold text-slate-900">John Smith</h3>
                <p className="text-xs text-slate-500">ID: #4829-921</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
              <div>
                <span className="block text-slate-500 text-xs">Age</span>
                <span className="font-medium">58 yrs</span>
              </div>
              <div>
                <span className="block text-slate-500 text-xs">Sex</span>
                <span className="font-medium">Male</span>
              </div>
              <div>
                <span className="block text-slate-500 text-xs">Height</span>
                <span className="font-medium">178 cm</span>
              </div>
              <div>
                <span className="block text-slate-500 text-xs">Weight</span>
                <span className="font-medium">85 kg</span>
              </div>
              <div>
                <span className="block text-slate-500 text-xs">Blood</span>
                <span className="font-medium">O+</span>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex-1">
            <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wide">Medical History</h4>
            <div className="space-y-4 relative pl-4 border-l-2 border-slate-100">
              <div className="relative">
                <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-slate-300 ring-4 ring-white"></span>
                <p className="text-xs text-slate-400 mb-0.5">Oct 2023</p>
                <p className="text-sm font-medium text-slate-800">Meniscus Tear (Right)</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-white"></span>
                <p className="text-xs text-slate-400 mb-0.5">Aug 2024</p>
                <p className="text-sm font-medium text-slate-800">Chronic Knee Pain</p>
                <p className="text-xs text-slate-500 mt-1">Patient reports stiffness in morning.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Image Viewer */}
        <div className="flex-1 flex flex-col gap-4 min-h-[500px]">
          <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800 flex flex-col h-full relative group">
            
            {/* Toolbar */}
            <div className="h-12 bg-slate-800/80 backdrop-blur border-b border-slate-700 flex items-center justify-between px-4">
              <span className="text-slate-300 text-xs font-mono">DICOM VIEW: AP_STANDING_L</span>
              <div className="flex items-center gap-2">
                 <button 
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  className={`p-1.5 rounded-lg transition-colors ${showHeatmap ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                  title="Toggle Attention Heatmap"
                >
                  <Layers size={16} />
                </button>
                <button 
                   onClick={() => setShowMask(!showMask)}
                   className={`p-1.5 rounded-lg transition-colors ${showMask ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                   title="Toggle Segmentation"
                >
                  <Eye size={16} />
                </button>
                <div className="h-4 w-px bg-slate-700 mx-1"></div>
                <button className="text-slate-400 hover:text-white p-1.5">
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>

            {/* Main Canvas Area */}
            <div className="flex-1 bg-black relative flex items-center justify-center overflow-hidden">
               <img 
                src={currentImage} 
                alt="X-ray scan" 
                className="max-h-full max-w-full object-contain transition-opacity duration-300"
                style={{ opacity: isEditing ? 0.5 : 1 }}
              />
              
              {/* Fake overlays for visual effect */}
              {showHeatmap && (
                 <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 via-transparent to-blue-500/20 mix-blend-overlay pointer-events-none"></div>
              )}
              {showMask && (
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="border-2 border-emerald-500/50 w-64 h-64 rounded-full bg-emerald-500/10"></div>
                 </div>
              )}

              {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="bg-slate-900/80 backdrop-blur-sm px-6 py-4 rounded-xl flex items-center gap-3 border border-slate-700 shadow-2xl">
                    <Loader2 className="animate-spin text-blue-500" />
                    <span className="text-white font-medium">Processing with Gemini 2.5...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Gemini Edit Bar */}
            <div className="p-4 bg-slate-800 border-t border-slate-700">
               <div className="flex gap-2">
                 <div className="relative flex-1">
                    <Wand2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <input 
                      type="text" 
                      value={editPrompt}
                      onChange={(e) => setEditPrompt(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleEditImage()}
                      placeholder="Ask AI to enhance image (e.g., 'Add a retro filter', 'High contrast mode')"
                      className="w-full bg-slate-900 text-white pl-10 pr-4 py-2.5 rounded-lg border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm placeholder:text-slate-600"
                    />
                 </div>
                 <button 
                  onClick={handleEditImage}
                  disabled={!editPrompt || isEditing}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                 >
                   <Send size={16} />
                   Generate
                 </button>
               </div>
               {editError && (
                 <div className="mt-2 text-red-400 text-xs flex items-center gap-1">
                   <AlertTriangle size={12} />
                   {editError}
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Right Column: AI Results */}
        <div className="w-full lg:w-80 flex flex-col gap-6 flex-shrink-0">
          
          {/* Result Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-slate-900">Diagnosis Result</h3>
               <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded uppercase tracking-wide">Attention Needed</span>
             </div>

             <div className="text-center mb-6">
                <div className="text-5xl font-bold text-slate-900 mb-1">Grade 3</div>
                <p className="text-slate-500 font-medium">Moderate Osteoarthritis</p>
             </div>

             <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Confidence Score</span>
                  <span className="font-bold text-slate-900">92.4%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-slate-900 h-2 rounded-full" style={{ width: '92.4%' }}></div>
                </div>
             </div>
          </div>

          {/* Probability Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-1">
            <h4 className="font-bold text-slate-900 mb-4 text-sm">KL Grade Probability</h4>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_PROBABILITIES}>
                  <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="prob" radius={[4, 4, 0, 0]}>
                    {MOCK_PROBABILITIES.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#3b82f6' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-medium transition-colors shadow-sm">
              <Download size={18} />
              Export
            </button>
            <button 
              onClick={() => navigate('/upload')}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-md shadow-blue-500/20"
            >
              <RotateCcw size={18} />
              New Scan
            </button>
          </div>

          {/* Clinical Notes */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
             <label className="block text-sm font-bold text-slate-900 mb-2">Clinical Notes</label>
             <textarea 
              className="w-full h-24 p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
              placeholder="Add observations..."
             ></textarea>
          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Analysis;
