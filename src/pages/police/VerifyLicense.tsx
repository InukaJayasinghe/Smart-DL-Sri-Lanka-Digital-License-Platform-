import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Scan, Search, User, CheckCircle } from 'lucide-react';
import LicenseCard from '../../components/LicenseCard';
import { mockUsers } from '../../utils/mockData';

const VerifyLicense: React.FC = () => {
  const [searchMethod, setSearchMethod] = useState<'face' | 'license' | 'nic'>('face');
  const [searchValue, setSearchValue] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [verifiedUser, setVerifiedUser] = useState(null);

  const handleFaceVerification = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setVerifiedUser(mockUsers[0]);
    }, 3000);
  };

  const handleSearch = () => {
    if (searchValue.trim()) {
      const user = mockUsers.find(u => 
        u.licenseNumber.includes(searchValue) || 
        u.nic.includes(searchValue) ||
        u.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setVerifiedUser(user || null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">License Verification</h1>
        <p className="text-gray-600">Verify driving licenses using AI-powered facial recognition</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Methods</h3>
          
          <div className="space-y-4">
            <div className="flex space-x-4">
              {[
                { method: 'face', label: 'Face Recognition', icon: Camera },
                { method: 'license', label: 'License Number', icon: Scan },
                { method: 'nic', label: 'NIC/Search', icon: Search }
              ].map(({ method, label, icon: Icon }) => (
                <button
                  key={method}
                  onClick={() => setSearchMethod(method as any)}
                  className={`flex-1 flex items-center justify-center space-x-2 p-3 rounded-lg border-2 transition-colors ${
                    searchMethod === method
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>

            {searchMethod === 'face' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
                  <div className="flex items-center justify-center h-48">
                    {isScanning ? (
                      <div className="text-center">
                        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                          <Scan className="h-8 w-8 text-white" />
                        </div>
                        <p className="text-gray-600">Scanning face...</p>
                        <div className="mt-2 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">Position face in front of camera</p>
                        <button
                          onClick={handleFaceVerification}
                          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          Start Face Scan
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {(searchMethod === 'license' || searchMethod === 'nic') && (
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder={
                      searchMethod === 'license' 
                        ? 'Enter license number (e.g., DL-2024-001234)'
                        : 'Enter NIC or name'
                    }
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleSearch}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
                  >
                    <Search className="h-4 w-4" />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Verification Result */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Result</h3>
          
          {verifiedUser ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-green-600 mb-4">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">License Verified Successfully</span>
              </div>
              <LicenseCard user={verifiedUser} showFull={true} />
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              <div className="text-center">
                <User className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No verification performed yet</p>
                <p className="text-sm text-gray-400 mt-1">
                  Use one of the verification methods above
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default VerifyLicense;