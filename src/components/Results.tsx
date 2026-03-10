import { AnalysisResult } from '../types';
import { AlertTriangle, CheckCircle, Info, ArrowRight, RefreshCw } from 'lucide-react';

interface ResultsProps {
  result: AnalysisResult;
  onReset: () => void;
}

export function Results({ result, onReset }: ResultsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'Mild Anemia': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Severe Anemia': return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const StatusIcon = () => {
    switch (result.status) {
      case 'Normal': return <CheckCircle className="w-8 h-8 text-emerald-600" />;
      case 'Mild Anemia': return <AlertTriangle className="w-8 h-8 text-amber-600" />;
      case 'Severe Anemia': return <AlertTriangle className="w-8 h-8 text-rose-600" />;
      default: return <Info className="w-8 h-8 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-slate-900">Analysis Results</h2>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm"
        >
          <RefreshCw className="w-4 h-4" />
          New Scan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`col-span-1 md:col-span-3 p-6 rounded-2xl border ${getStatusColor(result.status)} flex flex-col sm:flex-row items-start sm:items-center gap-6`}>
          <div className="p-4 bg-white/60 rounded-xl shrink-0">
            <StatusIcon />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium opacity-80 uppercase tracking-wider mb-1">Detected Status</p>
            <h3 className="text-3xl font-bold mb-2">{result.status}</h3>
            <p className="opacity-90">{result.recommendation}</p>
          </div>
          <div className="shrink-0 text-left sm:text-right border-t sm:border-t-0 sm:border-l border-black/10 pt-4 sm:pt-0 sm:pl-6 mt-4 sm:mt-0 w-full sm:w-auto">
            <p className="text-sm font-medium opacity-80 uppercase tracking-wider mb-1">Est. Hemoglobin</p>
            <p className="text-3xl font-bold font-mono">{result.hemoglobinLevel}</p>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-500" />
            Detailed Analysis
          </h4>
          <p className="text-slate-600 leading-relaxed">{result.analysis}</p>
          
          <div className="mt-6 pt-6 border-t border-slate-100">
            <h5 className="text-sm font-medium text-slate-900 mb-3">Model Confidence</h5>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full" 
                  style={{ width: result.confidence }}
                />
              </div>
              <span className="font-mono font-medium text-slate-700">{result.confidence}</span>
            </div>
          </div>
        </div>

        <div className="col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h4 className="font-semibold text-slate-900 mb-4">Analyzed Image</h4>
          <div className="flex-1 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
            <img src={result.imageUrl} alt="Analyzed" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      
      <div className="bg-slate-900 text-white p-6 rounded-2xl mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-semibold mb-1">Need a professional opinion?</h4>
          <p className="text-slate-400 text-sm">HemoScan is a screening tool, not a diagnostic device. Always consult a doctor for medical advice.</p>
        </div>
        <button className="shrink-0 px-6 py-3 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 transition-colors flex items-center gap-2">
          Find a Doctor <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
