import React, { useState } from 'react';
import { Patient, PatientSummary } from '../types';
import { Sparkles, Loader2, FileText, TrendingUp, AlertCircle } from 'lucide-react';
import { generatePatientSummary } from '../services/geminiService';

interface AIPatientSummaryProps {
  patient: Patient;
}

const AIPatientSummary: React.FC<AIPatientSummaryProps> = ({ patient }) => {
  const [summary, setSummary] = useState<PatientSummary | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const result = await generatePatientSummary(patient);
      setSummary(result);
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
      console.error('Summary generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Sparkles className="w-5 h-5 mr-2 text-purple-500" />
          AI Patient Summary
        </h3>
        <button
          onClick={handleGenerateSummary}
          disabled={isGenerating}
          className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Summary
            </>
          )}
        </button>
      </div>

      <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
        <p className="text-sm text-purple-800">
          <strong>AI-Assisted Overview:</strong> This summary provides a concise overview of the patient's 
          current condition based on available data. It is assistive and descriptive, not diagnostic or prescriptive.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {summary ? (
        <div className="space-y-4">
          {/* Overview */}
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
            <div className="flex items-start">
              <FileText className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Overview</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{summary.overview}</p>
              </div>
            </div>
          </div>

          {/* Key Points */}
          {summary.keyPoints.length > 0 && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">Key Points</h4>
                  <ul className="space-y-1">
                    {summary.keyPoints.map((point, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Recent Changes */}
          {summary.recentChanges.length > 0 && (
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-start">
                <TrendingUp className="w-5 h-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">Recent Changes</h4>
                  <ul className="space-y-1">
                    {summary.recentChanges.map((change, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Recommendations */}
          {summary.recommendations.length > 0 && (
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start">
                <Sparkles className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">Care Considerations</h4>
                  <ul className="space-y-1">
                    {summary.recommendations.map((rec, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="text-xs text-gray-500 italic text-center pt-2 border-t border-gray-200">
            Summary generated at {new Date().toLocaleString()} • AI-assisted, not a medical diagnosis
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Sparkles className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <p className="text-sm">Click "Generate Summary" to create an AI-powered patient overview</p>
        </div>
      )}
    </div>
  );
};

export default AIPatientSummary;
