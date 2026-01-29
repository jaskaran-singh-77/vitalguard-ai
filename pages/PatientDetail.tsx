import React, { useState } from 'react';
import { Patient, Vitals, AIAnalysisResult, User } from '../types';
import { ArrowLeft, User as UserIcon, Activity, AlertTriangle, CheckCircle, FileText, Lock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import VitalsForm from '../components/VitalsForm';
import PatientContextManager from '../components/PatientContextManager';
import PatientCommunication from '../components/PatientCommunication';
import AIPatientSummary from '../components/AIPatientSummary';
import { analyzePatientVitals } from '../services/geminiService';

interface PatientDetailProps {
  patient: Patient;
  currentUser: User;
  onBack: () => void;
  onUpdatePatient: (updatedPatient: Patient) => void;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, currentUser, onBack, onUpdatePatient }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const isContextOnly = patient.patientType === 'CONTEXT_ONLY';
  const isDoctor = currentUser.role === 'DOCTOR';
  const isNurse = currentUser.role === 'NURSE';

  // Format data for charts
  const chartData = patient.history.map(h => ({
    time: new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    hr: h.heartRate,
    sys: h.systolicBp,
    dia: h.diastolicBp,
    spO2: h.spO2
  }));

  const handleVitalsSubmit = async (newVitals: Omit<Vitals, 'timestamp'>) => {
    setIsAnalyzing(true);
    
    const vitalsEntry: Vitals = {
      ...newVitals,
      timestamp: new Date().toISOString()
    };

    // Optimistic update
    const updatedHistory = [...patient.history, vitalsEntry];
    let updatedPatient = { ...patient, history: updatedHistory };

    try {
      // AI Analysis
      const aiResult: AIAnalysisResult = await analyzePatientVitals(patient, vitalsEntry);
      
      updatedPatient = {
        ...updatedPatient,
        riskLevel: aiResult.riskLevel,
        aiAnalysis: aiResult.analysis,
        lastUpdated: new Date().toISOString()
      };
    } catch (err) {
      console.error("Analysis error", err);
    } finally {
      setIsAnalyzing(false);
      onUpdatePatient(updatedPatient);
    }
  };

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </button>

      {/* Patient Type Badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isContextOnly 
              ? 'bg-purple-100 text-purple-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {isContextOnly ? 'Care Coordination' : 'Continuous Monitoring'}
          </span>
          {isContextOnly && (
            <span className="text-sm text-gray-600">
              No live vitals • Task-based care
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isDoctor ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
          }`}>
            {currentUser.role}: {currentUser.name}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Info & Form/Context */}
        <div className="lg:col-span-1 space-y-6">
          {/* Patient Info Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <UserIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{patient.name}</h2>
                <p className="text-sm text-gray-500">{patient.age} yrs • {patient.gender}</p>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4 space-y-3">
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Condition</span>
                <p className="text-sm font-medium text-gray-900">{patient.condition}</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Room</span>
                <p className="text-sm font-medium text-gray-900">{patient.room}</p>
              </div>
              {isContextOnly && patient.context?.diagnosis && (
                <div>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Diagnosis</span>
                  <p className="text-sm font-medium text-gray-900">{patient.context.diagnosis}</p>
                </div>
              )}
            </div>
          </div>

          {!isContextOnly && (
            <>
              {/* AI Analysis Card */}
              <div className={`rounded-lg shadow-sm border p-6 ${
                patient.riskLevel === 'CRITICAL' ? 'bg-red-50 border-red-200' :
                patient.riskLevel === 'ATTENTION' ? 'bg-yellow-50 border-yellow-200' :
                'bg-green-50 border-green-200'
              }`}>
                <h3 className="text-lg font-bold flex items-center mb-2">
                   {patient.riskLevel === 'CRITICAL' ? <AlertTriangle className="mr-2 text-red-600" /> :
                    patient.riskLevel === 'ATTENTION' ? <AlertTriangle className="mr-2 text-yellow-600" /> :
                    <CheckCircle className="mr-2 text-green-600" />}
                   <span className={
                     patient.riskLevel === 'CRITICAL' ? 'text-red-800' :
                     patient.riskLevel === 'ATTENTION' ? 'text-yellow-800' :
                     'text-green-800'
                   }>Clinical Alert: {patient.riskLevel}</span>
                </h3>
                <p className="text-sm text-gray-700 mb-4">{patient.aiAnalysis || "No analysis available yet."}</p>
                <div className="text-xs text-gray-500 italic">
                  AI-generated risk assessment based on latest vitals.
                </div>
              </div>

              {isNurse && <VitalsForm onSubmit={handleVitalsSubmit} isAnalyzing={isAnalyzing} />}
              
              {isDoctor && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start">
                    <Lock className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-blue-900">Doctor View (Read-Only)</p>
                      <p className="text-xs text-blue-700 mt-1">
                        Vitals entry is restricted to nurses. You can view patient status and add instructions below.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Column: Charts, Context, Communication, or Summary */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Patient Summary - Available to both roles */}
          <AIPatientSummary patient={patient} />

          {/* Communication Thread */}
          <PatientCommunication 
            patient={patient} 
            currentUser={currentUser}
            onUpdatePatient={onUpdatePatient}
          />

          {isContextOnly ? (
            <>
              {isNurse ? (
                <PatientContextManager patient={patient} onUpdatePatient={onUpdatePatient} />
              ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Patient Context (Read-Only)</h3>
                  
                  {patient.context?.diagnosis && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Diagnosis</h4>
                      <p className="text-sm text-gray-600">{patient.context.diagnosis}</p>
                    </div>
                  )}

                  {patient.context?.medications && patient.context.medications.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Medications ({patient.context.medications.length})</h4>
                      <div className="space-y-2">
                        {patient.context.medications.map(med => (
                          <div key={med.id} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                            <div className="font-medium text-gray-900">{med.name}</div>
                            <div className="text-sm text-gray-600">
                              {med.dosage} • {med.frequency} • {med.route}
                              {med.timing && ` • ${med.timing}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {patient.context?.doctorInstructions && patient.context.doctorInstructions.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Doctor Instructions ({patient.context.doctorInstructions.length})</h4>
                      <div className="space-y-2">
                        {patient.context.doctorInstructions.map(inst => (
                          <div key={inst.id} className={`p-3 rounded-lg border ${
                            inst.priority === 'HIGH' ? 'bg-red-50 border-red-200' :
                            inst.priority === 'MEDIUM' ? 'bg-yellow-50 border-yellow-200' :
                            'bg-blue-50 border-blue-200'
                          }`}>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                                inst.priority === 'HIGH' ? 'bg-red-200 text-red-800' :
                                inst.priority === 'MEDIUM' ? 'bg-yellow-200 text-yellow-800' :
                                'bg-blue-200 text-blue-800'
                              }`}>
                                {inst.priority}
                              </span>
                              {inst.dueTime && <span className="text-xs text-gray-600">Due: {inst.dueTime}</span>}
                            </div>
                            <div className="text-sm text-gray-900">{inst.instruction}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              By {inst.createdBy} • {new Date(inst.createdAt).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start">
                      <Lock className="w-4 h-4 text-blue-600 mr-2 mt-0.5" />
                      <p className="text-xs text-blue-700">
                        Doctor view is read-only. Use the communication thread above to add instructions or comments for nurses.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {isDoctor && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-blue-500" />
                    Vitals Overview (Read-Only)
                  </h3>
                  {patient.history.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                      {(() => {
                        const latest = patient.history[patient.history.length - 1];
                        return (
                          <>
                            <div className="p-3 bg-gray-50 rounded">
                              <div className="text-xs text-gray-500">Heart Rate</div>
                              <div className="text-lg font-semibold">{latest.heartRate} bpm</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded">
                              <div className="text-xs text-gray-500">Blood Pressure</div>
                              <div className="text-lg font-semibold">{latest.systolicBp}/{latest.diastolicBp}</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded">
                              <div className="text-xs text-gray-500">SpO2</div>
                              <div className="text-lg font-semibold">{latest.spO2}%</div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded">
                              <div className="text-xs text-gray-500">Temperature</div>
                              <div className="text-lg font-semibold">{latest.temperature}°C</div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No vitals recorded yet</p>
                  )}
                </div>
              )}

              {isNurse && chartData.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-blue-500" />
                    Vitals Trends
                  </h3>
                  
                  <div className="h-64 w-full mb-8">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Heart Rate & SpO2</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="time" />
                        <YAxis yAxisId="left" domain={[40, 160]} />
                        <YAxis yAxisId="right" orientation="right" domain={[80, 100]} />
                        <Tooltip />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="hr" stroke="#ef4444" name="Heart Rate (bpm)" strokeWidth={2} dot={false} />
                        <Line yAxisId="right" type="monotone" dataKey="spO2" stroke="#06b6d4" name="SpO2 (%)" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="h-64 w-full">
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Blood Pressure</h4>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="time" />
                        <YAxis domain={[40, 200]} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="sys" stroke="#3b82f6" name="Systolic" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="dia" stroke="#93c5fd" name="Diastolic" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;
