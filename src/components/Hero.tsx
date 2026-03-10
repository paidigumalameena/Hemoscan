import { ShieldCheck, Zap, Eye } from 'lucide-react';

export function Hero() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
        AI-Based Hemoglobin Detection
      </h1>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
        A non-invasive, accessible screening tool for early detection of Iron Deficiency Anemia using advanced image analysis of the eye conjunctiva or fingernail.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <Eye className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-2">Non-Invasive</h3>
          <p className="text-sm text-slate-600">No needles required. Simply capture an image of your eye conjunctiva or fingernail.</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
            <Zap className="w-5 h-5 text-emerald-600" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-2">Instant Results</h3>
          <p className="text-sm text-slate-600">Powered by machine learning to provide immediate hemoglobin level estimates.</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-2">Early Detection</h3>
          <p className="text-sm text-slate-600">Identify potential anemia risks early and get actionable health recommendations.</p>
        </div>
      </div>
    </div>
  );
}
