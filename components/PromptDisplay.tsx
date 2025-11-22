import React, { useState } from 'react';
import { StructuredPrompt } from '../types';
import { CopyIcon, CheckIcon } from './Icons';

interface PromptDisplayProps {
  data: StructuredPrompt;
}

export const PromptDisplay: React.FC<PromptDisplayProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  // Construct a Markdown string from the structured data for easy copying
  const constructMarkdown = () => {
    return `
# Role
${data.role}

## Context
${data.context}

## Skills & Capabilities
${data.skills.map(s => `- ${s}`).join('\n')}

## Constraints & Rules
${data.constraints.map(c => `- ${c}`).join('\n')}

## Workflow
${data.workflow.map((w, i) => `${i + 1}. ${w}`).join('\n')}

## Output Format
${data.outputFormat}

## Few-Shot Examples
${data.examples.map((ex, i) => `
### Example ${i + 1}
**Input:**
${ex.input}

**Output:**
${ex.output}
`).join('\n')}

## Initialization
${data.initialization}
    `.trim();
  };

  const handleCopy = () => {
    const text = constructMarkdown();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-white tracking-tight">Generated Prompt Engineering</h2>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            copied 
              ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
              : 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg hover:shadow-brand-500/30'
          }`}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Copied!' : 'Copy Full Prompt'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Role & Context */}
        <div className="col-span-1 md:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
          <SectionHeader title="Role & Persona" />
          <p className="text-slate-300 text-lg leading-relaxed">{data.role}</p>
          <div className="mt-4 pt-4 border-t border-slate-700/50">
             <h4 className="text-sm font-semibold text-brand-400 uppercase tracking-wider mb-2">Context</h4>
             <p className="text-slate-400">{data.context}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
          <SectionHeader title="Skills" count={data.skills.length} />
          <ul className="space-y-2">
            {data.skills.map((skill, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300">
                <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-brand-400"></span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Constraints */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
          <SectionHeader title="Constraints & Rules" count={data.constraints.length} color="text-red-400" />
          <ul className="space-y-2">
            {data.constraints.map((constraint, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300">
                <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-red-400"></span>
                <span>{constraint}</span>
              </li>
            ))}
          </ul>
        </div>

         {/* Workflow */}
         <div className="col-span-1 md:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
          <SectionHeader title="Workflow" />
          <div className="space-y-4">
            {data.workflow.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-slate-700 text-brand-400 font-bold border border-slate-600">
                  {i + 1}
                </div>
                <p className="py-1 text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Examples */}
        <div className="col-span-1 md:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
          <SectionHeader title="Few-Shot Examples" />
          <div className="grid grid-cols-1 gap-4">
            {data.examples.map((ex, i) => (
              <div key={i} className="bg-slate-900/50 rounded-lg border border-slate-700/50 overflow-hidden">
                <div className="bg-slate-900 px-4 py-2 border-b border-slate-700/50">
                  <span className="text-xs font-mono text-slate-500">Example {i + 1}</span>
                </div>
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs uppercase text-slate-500 font-bold mb-1 block">Input</span>
                    <div className="text-slate-300 bg-slate-800/30 p-2 rounded text-sm font-mono whitespace-pre-wrap">{ex.input}</div>
                  </div>
                  <div>
                     <span className="text-xs uppercase text-brand-500 font-bold mb-1 block">Output</span>
                    <div className="text-brand-100 bg-brand-900/10 border border-brand-500/10 p-2 rounded text-sm font-mono whitespace-pre-wrap">{ex.output}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Initialization */}
        <div className="col-span-1 md:col-span-2 bg-gradient-to-r from-brand-900/20 to-slate-900/20 border border-brand-500/20 rounded-xl p-6 backdrop-blur-sm">
           <SectionHeader title="Initialization Phrase" color="text-brand-300" />
           <p className="text-brand-100 italic font-medium">"{data.initialization}"</p>
        </div>

      </div>
    </div>
  );
};

const SectionHeader = ({ title, count, color = "text-brand-400" }: { title: string, count?: number, color?: string }) => (
  <div className="flex items-center gap-2 mb-4">
    <h3 className={`text-lg font-bold uppercase tracking-widest ${color}`}>{title}</h3>
    {count !== undefined && (
      <span className="px-2 py-0.5 rounded-full bg-slate-700 text-xs font-mono text-slate-300">{count}</span>
    )}
  </div>
);
