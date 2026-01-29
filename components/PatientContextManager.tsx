import React, { useState } from 'react';
import { Patient, Medication, DoctorInstruction, ReportImage, TaskPriority } from '../types';
import { Plus, Pill, FileText, Upload, Trash2, AlertCircle } from 'lucide-react';
import { extractReportData } from '../services/geminiService';

interface PatientContextManagerProps {
  patient: Patient;
  onUpdatePatient: (updatedPatient: Patient) => void;
}

const PatientContextManager: React.FC<PatientContextManagerProps> = ({ patient, onUpdatePatient }) => {
  const [showMedicationForm, setShowMedicationForm] = useState(false);
  const [showInstructionForm, setShowInstructionForm] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);

  // Medication form state
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');
  const [medFrequency, setMedFrequency] = useState('');
  const [medRoute, setMedRoute] = useState('oral');
  const [medTiming, setMedTiming] = useState('');

  // Instruction form state
  const [instruction, setInstruction] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [dueTime, setDueTime] = useState('');
  const [doctorName, setDoctorName] = useState('Dr. Smith');

  const context = patient.context || {
    diagnosis: '',
    medications: [],
    doctorInstructions: [],
    reports: [],
  };

  const handleAddMedication = () => {
    const newMed: Medication = {
      id: Date.now().toString(),
      name: medName,
      dosage: medDosage,
      frequency: medFrequency,
      route: medRoute,
      timing: medTiming || undefined
    };

    const updatedContext = {
      ...context,
      medications: [...context.medications, newMed]
    };

    onUpdatePatient({ ...patient, context: updatedContext });
    
    // Reset form
    setMedName('');
    setMedDosage('');
    setMedFrequency('');
    setMedRoute('oral');
    setMedTiming('');
    setShowMedicationForm(false);
  };

  const handleAddInstruction = () => {
    const newInstruction: DoctorInstruction = {
      id: Date.now().toString(),
      instruction,
      priority,
      dueTime: dueTime || undefined,
      createdAt: new Date().toISOString(),
      createdBy: doctorName
    };

    const updatedContext = {
      ...context,
      doctorInstructions: [...context.doctorInstructions, newInstruction]
    };

    onUpdatePatient({ ...patient, context: updatedContext });
    
    // Reset form
    setInstruction('');
    setPriority('MEDIUM');
    setDueTime('');
    setShowInstructionForm(false);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);

    try {
      // Create a data URL for the image
      const reader = new FileReader();
      reader.onload = async (event) => {
        const imageUrl = event.target?.result as string;
        
        // Extract data using AI
        const extractedData = await extractReportData(imageUrl);
        
        const newReport: ReportImage = {
          id: Date.now().toString(),
          url: imageUrl,
          uploadedAt: new Date().toISOString(),
          extractedData: extractedData.rawText,
          type: 'PRESCRIPTION'
        };

        // Add extracted medications
        const updatedMedications = [...context.medications, ...extractedData.medications];
        
        const updatedContext = {
          ...context,
          medications: updatedMedications,
          reports: [...context.reports, newReport],
          diagnosis: extractedData.diagnosis || context.diagnosis
        };

        onUpdatePatient({ ...patient, context: updatedContext });
        setIsExtracting(false);
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error processing image:', error);
      setIsExtracting(false);
    }
  };

  const handleDeleteMedication = (id: string) => {
    const updatedContext = {
      ...context,
      medications: context.medications.filter(m => m.id !== id)
    };
    onUpdatePatient({ ...patient, context: updatedContext });
  };

  const handleDeleteInstruction = (id: string) => {
    const updatedContext = {
      ...context,
      doctorInstructions: context.doctorInstructions.filter(i => i.id !== id)
    };
    onUpdatePatient({ ...patient, context: updatedContext });
  };

  return (
    <div className="space-y-6">
      {/* Upload Report Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Upload className="w-5 h-5 mr-2 text-blue-500" />
          Upload Report / Prescription
        </h3>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="report-upload"
            disabled={isExtracting}
          />
          <label
            htmlFor="report-upload"
            className={`cursor-pointer ${isExtracting ? 'opacity-50' : ''}`}
          >
            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">
              {isExtracting ? 'Extracting data...' : 'Click to upload image of report or prescription'}
            </p>
            <p className="text-xs text-gray-500 mt-1">AI will extract medications and key information</p>
          </label>
        </div>

        {context.reports.length > 0 && (
          <div className="mt-4 space-y-2">
            <h4 className="text-sm font-medium text-gray-700">Uploaded Reports</h4>
            {context.reports.map(report => (
              <div key={report.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-700">
                    {report.type} - {new Date(report.uploadedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Medications Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Pill className="w-5 h-5 mr-2 text-green-500" />
            Medications
          </h3>
          <button
            onClick={() => setShowMedicationForm(!showMedicationForm)}
            className="flex items-center text-sm text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Medication
          </button>
        </div>

        {showMedicationForm && (
          <div className="mb-4 p-4 bg-gray-50 rounded-lg space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Medication name"
                value={medName}
                onChange={(e) => setMedName(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
              <input
                type="text"
                placeholder="Dosage (e.g., 500mg)"
                value={medDosage}
                onChange={(e) => setMedDosage(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Frequency (e.g., 2x daily)"
                value={medFrequency}
                onChange={(e) => setMedFrequency(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
              <select
                value={medRoute}
                onChange={(e) => setMedRoute(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="oral">Oral</option>
                <option value="IV">IV</option>
                <option value="injection">Injection</option>
                <option value="topical">Topical</option>
              </select>
              <input
                type="text"
                placeholder="Timing (optional)"
                value={medTiming}
                onChange={(e) => setMedTiming(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowMedicationForm(false)}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMedication}
                disabled={!medName || !medDosage || !medFrequency}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                Add
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {context.medications.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No medications added yet</p>
          ) : (
            context.medications.map(med => (
              <div key={med.id} className="flex items-start justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{med.name}</div>
                  <div className="text-sm text-gray-600">
                    {med.dosage} • {med.frequency} • {med.route}
                    {med.timing && ` • ${med.timing}`}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteMedication(med.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Doctor Instructions Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-orange-500" />
            Doctor Instructions
          </h3>
          <button
            onClick={() => setShowInstructionForm(!showInstructionForm)}
            className="flex items-center text-sm text-blue-600 hover:text-blue-700"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Instruction
          </button>
        </div>

        {showInstructionForm && (
          <div className="mb-4 p-4 bg-gray-50 rounded-lg space-y-3">
            <textarea
              placeholder="Enter care instruction..."
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
            <div className="grid grid-cols-3 gap-3">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="LOW">Low Priority</option>
                <option value="MEDIUM">Medium Priority</option>
                <option value="HIGH">High Priority</option>
              </select>
              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
              <input
                type="text"
                placeholder="Doctor name"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowInstructionForm(false)}
                className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddInstruction}
                disabled={!instruction}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                Add
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {context.doctorInstructions.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No instructions added yet</p>
          ) : (
            context.doctorInstructions.map(inst => (
              <div
                key={inst.id}
                className={`flex items-start justify-between p-3 rounded-lg border ${
                  inst.priority === 'HIGH' ? 'bg-red-50 border-red-200' :
                  inst.priority === 'MEDIUM' ? 'bg-yellow-50 border-yellow-200' :
                  'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      inst.priority === 'HIGH' ? 'bg-red-200 text-red-800' :
                      inst.priority === 'MEDIUM' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-blue-200 text-blue-800'
                    }`}>
                      {inst.priority}
                    </span>
                    {inst.dueTime && (
                      <span className="text-xs text-gray-600">Due: {inst.dueTime}</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-900">{inst.instruction}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    By {inst.createdBy} • {new Date(inst.createdAt).toLocaleString()}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteInstruction(inst.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientContextManager;
