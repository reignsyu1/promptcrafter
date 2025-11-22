import React, { useState } from 'react';
import { generateStructuredPrompt } from './services/geminiService';
import { StructuredPrompt, GenerationState } from './types';
import { PromptDisplay } from './components/PromptDisplay';
import { SparklesIcon, ArrowRightIcon } from './components/Icons';

export default function App() {
  const [input, setInput] = useState('');
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    data: null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setState({ isLoading: true, error: null, data: null });

    try {
      const result = await generateStructuredPrompt(input);
      setState({ isLoading: false, error: null, data: result });
    } catch (err) {
      setState({ 
        isLoading: false, 
        error: "Failed to generate prompt. Please try again or check your API key.", 
        data: null 
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 selection:bg-brand-500/30 selection:text-brand-100 font-sans">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-brand-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-brand-300 text-sm font-medium mb-4">
            <SparklesIcon />
            <span>Powered by Gemini 2.5 Flash</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 tracking-tight">
            Prompt<span className="text-brand-500">Craft</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Transform simple ideas into professional-grade, structured System Prompts for any LLM.
          </p>
        </div>

        {/* Input Section */}
        <div className={`transition-all duration-500 ${state.data ? 'mb-12' : 'mb-0'}`}>
          <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative bg-slate-800 rounded-2xl p-2 shadow-2xl flex flex-col md:flex-row gap-2 border border-slate-700/50">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your AI agent (e.g., 'A strict python code reviewer' or 'A creative storytelling bot for kids')..."
                className="w-full bg-transparent text-white placeholder-slate-500 text-lg px-4 py-3 rounded-xl focus:outline-none resize-none h-[60px] md:h-auto min-h-[60px] flex-grow leading-relaxed"
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
              <button
                type="submit"
                disabled={state.isLoading || !input.trim()}
                className="flex items-center justify-center gap-2 px-8 py-3 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-brand-500/25 md:w-auto w-full whitespace-nowrap"
              >
                {state.isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Craft</span>
                    <ArrowRightIcon />
                  </>
                )}
              </button>
            </div>
            <p className="text-center text-slate-500 text-sm mt-3">Press Enter to generate</p>
          </form>

          {state.error && (
            <div className="mt-6 mx-auto max-w-2xl p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-lg text-center">
              {state.error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {state.data && (
          <div className="animate-fade-in pb-20">
             <div className="h-px w-full max-w-md mx-auto bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-12"></div>
            <PromptDisplay data={state.data} />
          </div>
        )}
      </div>
    </div>
  );
}
