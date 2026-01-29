import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import RoleSelection from './components/RoleSelection';
import Dashboard from './pages/Dashboard';
import PatientDetail from './pages/PatientDetail';
import { Patient, User } from './types';
import { getPatients } from './services/mockData';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load initial mock data
    getPatients().then(data => {
      setPatients(data);
      setLoading(false);
    });
  }, []);

  const handlePatientUpdate = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  const handleAddPatient = (newPatient: Omit<Patient, 'id' | 'lastUpdated'>) => {
    const patient: Patient = {
      ...newPatient,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString()
    };
    setPatients(prev => [...prev, patient]);
  };

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  // Show role selection if no user is logged in
  if (!currentUser) {
    return <RoleSelection onRoleSelect={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
            <span className="ml-4 text-gray-500 text-lg">Loading Patient Data...</span>
          </div>
        ) : selectedPatient ? (
          <PatientDetail 
            patient={selectedPatient}
            currentUser={currentUser}
            onBack={() => setSelectedPatientId(null)}
            onUpdatePatient={handlePatientUpdate}
          />
        ) : (
          <Dashboard 
            patients={patients}
            currentUser={currentUser}
            onPatientClick={setSelectedPatientId}
            onAddPatient={handleAddPatient}
          />
        )}
      </main>
    </div>
  );
};

export default App;
