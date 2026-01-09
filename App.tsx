
import React, { useState, useCallback } from 'react';
import { processTriage } from './services/geminiService';
import { TriageState, UrgencyLevel } from './types';
import { UrgencyBadge } from './components/UrgencyBadge';

const EXAMPLES = [
  "Ndwaye umutwe cyane kandi mfite umuriro.",
  "Mpamye nduka kandi mfite impiswi kuva ejo.",
  "Mfite ikibazo cyo guhumeka neza kandi mpurwa mu gatuza.",
  "Umwana wanjye yanze kurya kandi arasusumira."
];

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [state, setState] = useState<TriageState>({
    loading: false,
    error: null,
    result: null,
  });

  const handleTriage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    setState({ loading: true, error: null, result: null });

    try {
      const result = await processTriage(input);
      setState({ loading: false, error: null, result });
    } catch (err) {
      setState({ 
        loading: false, 
        error: "Habaye ikibazo mu gusesengura ubu butumwa. Mwongere mugezeho ubutumwa bwanyu cyangwa mugerageze nyuma.", 
        result: null 
      });
    }
  };

  const selectExample = (example: string) => {
    setInput(example);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-slate-50 p-4 md:p-8">
      <header className="w-full max-w-2xl mb-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-600 p-3 rounded-2xl shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Amagara Triage</h1>
        <p className="text-slate-600">Umufasha wawe mu kureba uburemere bw'indwara mu Kinyarwanda.</p>
      </header>

      <main className="w-full max-w-2xl space-y-6">
        {/* Input Card */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Sobanura uko wiyumva (ibimenyetso):
          </label>
          <form onSubmit={handleTriage} className="space-y-4">
            <textarea
              className="w-full h-32 p-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-800"
              placeholder="Urugero: Ndwaye umutwe, mfite umuriro kandi nkorora..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={state.loading}
            />
            <div className="flex flex-wrap gap-2 mb-4">
              {EXAMPLES.map((ex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => selectExample(ex)}
                  className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 py-1 px-3 rounded-full transition-colors"
                >
                  {ex.substring(0, 30)}...
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={state.loading || !input.trim()}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center space-x-2 ${
                state.loading || !input.trim() 
                  ? 'bg-slate-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-md hover:shadow-lg'
              }`}
            >
              {state.loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Gusesengura...</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                  </svg>
                  <span>Soma Inama</span>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Error State */}
        {state.error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex items-start space-x-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-sm">{state.error}</p>
          </div>
        )}

        {/* Result Card */}
        {state.result && (
          <section className={`bg-white rounded-2xl shadow-xl border-t-4 p-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 ${
            state.result.urgency === UrgencyLevel.RED ? 'border-red-500' : 
            state.result.urgency === UrgencyLevel.YELLOW ? 'border-yellow-500' : 'border-green-500'
          }`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-slate-900">Icyemezo Cyavuye mu Isuzuma</h2>
              <UrgencyBadge level={state.result.urgency} />
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Inama</h3>
                <p className="text-lg text-slate-800 font-medium leading-relaxed">
                  {state.result.recommendation_rw}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Impamvu</h3>
                <p className="text-slate-700 leading-relaxed">
                  {state.result.reason_rw}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <p className="text-xs text-slate-400 italic text-center">
                  {state.result.disclaimer_rw}
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-auto py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Amagara Triage. Inama rusange gusa.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <span className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span> Mitwarire
          </span>
          <span className="flex items-center">
            <span className="w-2 h-2 bg-yellow-500 rounded-full mr-1"></span> Kigo Nderabuzima
          </span>
          <span className="flex items-center">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span> Ibitaro
          </span>
        </div>
      </footer>
    </div>
  );
};

export default App;
