import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Fingerprint, Eye, User, Badge, CheckCircle } from 'lucide-react';
import { AuthUser, UserRole } from '../App';
import { mockUsers, mockPoliceUsers } from '../utils/mockData';

interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [userType, setUserType] = useState<UserRole>('driver');
  const [authMethod, setAuthMethod] = useState<'biometric' | 'credentials'>('biometric');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleBiometricAuth = () => {
    setIsAuthenticating(true);
    
    setTimeout(() => {
      setIsAuthenticating(false);
      setAuthSuccess(true);
      
      setTimeout(() => {
        const user = userType === 'driver' 
          ? { ...mockUsers[0], role: 'driver' as UserRole }
          : { ...mockPoliceUsers[0], role: 'police' as UserRole };
        onLogin(user);
      }, 1000);
    }, 2500);
  };

  const handleCredentialAuth = () => {
    if (credentials.username && credentials.password) {
      setIsAuthenticating(true);
      
      setTimeout(() => {
        setIsAuthenticating(false);
        setAuthSuccess(true);
        
        setTimeout(() => {
          const user = userType === 'driver' 
            ? { ...mockUsers[0], role: 'driver' as UserRole }
            : { ...mockPoliceUsers[0], role: 'police' as UserRole };
          onLogin(user);
        }, 1000);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md border border-white/20"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Smart DL</h1>
          <p className="text-blue-200">Sri Lanka Digital License Platform</p>
        </div>

        {!authSuccess ? (
          <>
            {/* User Type Selection */}
            <div className="mb-6">
              <p className="text-white text-sm mb-3">Select User Type</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setUserType('driver')}
                  className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                    userType === 'driver'
                      ? 'border-blue-400 bg-blue-400/20'
                      : 'border-white/20 bg-white/5'
                  }`}
                >
                  <User className="h-6 w-6 text-white mx-auto mb-1" />
                  <p className="text-white text-sm">Driver</p>
                </button>
                <button
                  onClick={() => setUserType('police')}
                  className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                    userType === 'police'
                      ? 'border-blue-400 bg-blue-400/20'
                      : 'border-white/20 bg-white/5'
                  }`}
                >
                  <Badge className="h-6 w-6 text-white mx-auto mb-1" />
                  <p className="text-white text-sm">Police</p>
                </button>
              </div>
            </div>

            {/* Auth Method Selection */}
            <div className="mb-6">
              <p className="text-white text-sm mb-3">Authentication Method</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setAuthMethod('biometric')}
                  className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                    authMethod === 'biometric'
                      ? 'border-blue-400 bg-blue-400/20'
                      : 'border-white/20 bg-white/5'
                  }`}
                >
                  <Fingerprint className="h-6 w-6 text-white mx-auto mb-1" />
                  <p className="text-white text-xs">Biometric</p>
                </button>
                <button
                  onClick={() => setAuthMethod('credentials')}
                  className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                    authMethod === 'credentials'
                      ? 'border-blue-400 bg-blue-400/20'
                      : 'border-white/20 bg-white/5'
                  }`}
                >
                  <User className="h-6 w-6 text-white mx-auto mb-1" />
                  <p className="text-white text-xs">Credentials</p>
                </button>
              </div>
            </div>

            {authMethod === 'biometric' ? (
              <div className="text-center mb-8">
                <motion.div
                  animate={isAuthenticating ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ repeat: isAuthenticating ? Infinity : 0, duration: 1 }}
                  className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Fingerprint className="h-12 w-12 text-white" />
                </motion.div>
                
                {isAuthenticating ? (
                  <div>
                    <p className="text-white font-medium mb-2">Authenticating...</p>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 2.5 }}
                        className="bg-gradient-to-r from-blue-400 to-purple-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-blue-200">
                    Touch the fingerprint sensor to authenticate
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                <input
                  type="text"
                  placeholder={userType === 'driver' ? 'License Number' : 'Officer ID'}
                  value={credentials.username}
                  onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-blue-400"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-blue-400"
                />
              </div>
            )}

            <button
              onClick={authMethod === 'biometric' ? handleBiometricAuth : handleCredentialAuth}
              disabled={isAuthenticating || (authMethod === 'credentials' && (!credentials.username || !credentials.password))}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-semibold mb-4 disabled:opacity-50"
            >
              {isAuthenticating ? 'Authenticating...' : 'Sign In'}
            </button>

            <div className="text-center text-xs text-blue-200">
              <p>Demo Credentials:</p>
              <p>Driver: DL-2024-001234 / password</p>
              <p>Police: OFF-001 / password</p>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Authentication Successful</h2>
            <p className="text-green-200">
              Welcome, {userType === 'driver' ? 'Kasun Perera' : 'Officer Silva'}!
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default LoginPage;