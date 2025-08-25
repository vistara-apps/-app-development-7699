import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const CodeSnippet = ({ code, language = 'solidity', variant = 'default' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <div className="card bg-gray-900 text-gray-100 relative">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-400 uppercase tracking-wider">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      
      <pre className="overflow-x-auto">
        <code className="text-sm leading-relaxed">{code}</code>
      </pre>
    </div>
  );
};

export default CodeSnippet;