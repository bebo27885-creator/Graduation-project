import React from 'react';
import Layout from '../components/Layout';
import { User, Bell, Shield, Server, CreditCard, Save } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">System Settings</h1>
        <p className="text-slate-500 mb-8">Manage your account preferences and AI model configurations</p>

        <div className="space-y-6">
          
          {/* Profile Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <User size={24} />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Profile Settings</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input type="text" defaultValue="Dr. John Smith" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input type="email" defaultValue="doctor@medai.com" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Specialty</label>
                <input type="text" defaultValue="Radiology / Orthopedics" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">License Number</label>
                <input type="text" defaultValue="MD-99283-NY" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" disabled />
              </div>
            </div>
          </div>

          {/* AI Configuration */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
             <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                <Server size={24} />
              </div>
              <h2 className="text-lg font-bold text-slate-900">AI Model Configuration</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <div>
                  <h3 className="font-medium text-slate-900">Model Version</h3>
                  <p className="text-sm text-slate-500">Select the neural network version used for analysis</p>
                </div>
                <select className="px-4 py-2 border border-slate-200 rounded-lg bg-slate-50 outline-none">
                  <option>MedAI-Knee v2.4 (Stable)</option>
                  <option>MedAI-Knee v2.5 (Beta)</option>
                  <option>MedAI-General v1.0</option>
                </select>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-50">
                <div>
                  <h3 className="font-medium text-slate-900">Confidence Threshold</h3>
                  <p className="text-sm text-slate-500">Minimum confidence score to auto-flag diagnoses</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-slate-700">85%</span>
                  <input type="range" className="w-32 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                </div>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="font-medium text-slate-900">Auto-Generate Reports</h3>
                  <p className="text-sm text-slate-500">Automatically draft clinical notes based on AI findings</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
             <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <Bell size={24} />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Notifications</h2>
            </div>

            <div className="space-y-4">
              {['Critical Result Alerts', 'System Maintenance Updates', 'Weekly Summary Reports'].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-slate-700">{item}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={idx === 0} />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button className="px-6 py-2.5 border border-slate-300 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2.5 bg-blue-600 rounded-xl text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 flex items-center gap-2">
              <Save size={18} />
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </Layout>
  );
};

export default Settings;