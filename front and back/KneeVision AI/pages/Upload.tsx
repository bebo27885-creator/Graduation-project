import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { UploadCloud, File, X, CheckCircle, Shield } from 'lucide-react';
import { UploadedFile } from '../types';

const Upload: React.FC = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const simulateUpload = (newFiles: File[]) => {
    const newUploadedFiles: UploadedFile[] = newFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      progress: 0,
      status: 'uploading',
      file: file,
      previewUrl: URL.createObjectURL(file)
    }));

    setFiles(prev => [...prev, ...newUploadedFiles]);

    // Simulate progress
    newUploadedFiles.forEach(fileObj => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setFiles(prev => prev.map(f => f.id === fileObj.id ? { ...f, progress: 100, status: 'completed' } : f));
        } else {
          setFiles(prev => prev.map(f => f.id === fileObj.id ? { ...f, progress } : f));
        }
      }, 300);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    simulateUpload(droppedFiles);
  };

  const handleBrowse = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      simulateUpload(selectedFiles);
    }
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">New Knee Analysis</h1>
            <p className="text-slate-500">Upload patient scans for AI diagnostic processing</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Upload Area */}
          <div className="lg:col-span-2 space-y-6">
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                border-3 border-dashed rounded-2xl p-12 text-center transition-all duration-200
                ${isDragging 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-slate-300 bg-white hover:border-blue-400 hover:bg-slate-50'
                }
              `}
            >
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <UploadCloud size={32} />
              </div>
              
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                Drag & Drop scans here
              </h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                Support for DICOM, JPG, PNG files. High resolution recommended for best accuracy.
              </p>

              <label className="inline-flex">
                <input type="file" multiple className="hidden" onChange={handleBrowse} accept="image/*,.dcm" />
                <span className="px-6 py-3 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 cursor-pointer shadow-sm transition-colors">
                  Browse Files
                </span>
              </label>

              <div className="mt-8 flex items-center justify-center gap-2 text-emerald-600 text-sm font-medium">
                <Shield size={16} />
                <span>HIPAA Compliant Secure Upload</span>
              </div>
            </div>

            {/* File List */}
            {files.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-200 font-medium text-slate-700">
                  Uploaded Files ({files.length})
                </div>
                <div className="divide-y divide-slate-100">
                  {files.map(file => (
                    <div key={file.id} className="p-4 flex items-center gap-4">
                      <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {file.previewUrl ? (
                          <img src={file.previewUrl} alt="preview" className="h-full w-full object-cover" />
                        ) : (
                          <File className="text-slate-400" />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium text-slate-900 truncate">{file.name}</span>
                          <span className="text-xs text-slate-500">{file.size}</span>
                        </div>
                        
                        <div className="w-full bg-slate-100 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              file.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'
                            }`} 
                            style={{ width: `${file.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {file.status === 'completed' ? (
                          <CheckCircle className="text-emerald-500 h-5 w-5" />
                        ) : (
                          <span className="text-xs text-blue-600 font-medium">{Math.round(file.progress)}%</span>
                        )}
                        <button 
                          onClick={() => removeFile(file.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
                   <button 
                    disabled={files.length === 0 || files.some(f => f.status !== 'completed')}
                    onClick={() => navigate('/analysis', { state: { uploadedImage: files[0]?.previewUrl } })}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-blue-500/20"
                   >
                     Proceed to Analysis
                   </button>
                </div>
              </div>
            )}
          </div>

          {/* Guidelines Sidebar */}
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
              <h4 className="font-semibold text-blue-900 mb-3">Submission Guidelines</h4>
              <ul className="space-y-3 text-sm text-blue-800">
                <li className="flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                  Ensure scan includes full joint view with 5cm margin
                </li>
                <li className="flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                  Remove patient identifiers if not using secure tunnel
                </li>
                <li className="flex gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                  Minimum resolution: 2048x2048 px
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-3">Recent Uploads</h4>
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                    <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                    <span className="truncate">Patient_Scan_00{i}_Knee_L.dcm</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default Upload;
