import { useState } from 'react';
import { FiCode, FiCopy } from 'react-icons/fi';
import { codeExplainerApi } from '../api/codeExplainerApi';
import { useNotification } from '../../../context/NotificationContext';
import Card from '../../../components/common/Card/Card';
import Select from '../../../components/common/Select/Select';
import Button from '../../../components/common/Button/Button';

const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'php', label: 'PHP' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
];

const ANALYSIS_TYPES = [
  { value: 'all', label: 'Explain + find bugs + suggest improvements' },
  { value: 'explain', label: 'Explain only' },
  { value: 'find_bugs', label: 'Find bugs only' },
  { value: 'suggest_improvements', label: 'Suggest improvements only' },
];

export default function CodeExplainer() {
  const { success, error: notifyError } = useNotification();
  const [language, setLanguage] = useState('javascript');
  const [analysisType, setAnalysisType] = useState('all');
  const [code, setCode] = useState('');
  const [result, setResult] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) {
      notifyError('Paste some code first.');
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await codeExplainerApi.explain({ language, analysisType, code });
      setResult(response.data.result);
    } catch (err) {
      notifyError(err.message || 'Could not analyze the code. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    success('Copied to clipboard.');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">Code Explainer</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Paste JavaScript, PHP, HTML, or CSS — get a plain-language walkthrough.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <Card padding="lg" className="space-y-4 h-fit">
          <div className="grid grid-cols-2 gap-3">
            <Select label="Language" options={LANGUAGES} value={language} onChange={(e) => setLanguage(e.target.value)} />
            <Select label="What do you need?" options={ANALYSIS_TYPES} value={analysisType} onChange={(e) => setAnalysisType(e.target.value)} />
          </div>

          <div>
            <label htmlFor="code" className="block text-sm font-medium mb-1.5">Code</label>
            <textarea
              id="code"
              rows={14}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              spellCheck={false}
              className="w-full resize-y rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3.5 py-2.5 text-sm font-mono placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted placeholder:font-body focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <Button variant="primary" className="w-full" isLoading={isAnalyzing} onClick={handleAnalyze}>
            Analyze code
          </Button>
        </Card>

        {/* Result */}
        <Card padding="lg" className="min-h-[24rem] flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Result</h2>
            {result && (
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-ink-light-muted dark:text-ink-dark-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <FiCopy size={13} /> Copy
              </button>
            )}
          </div>

          {result ? (
            <p className="text-sm whitespace-pre-wrap leading-relaxed flex-1 overflow-y-auto scrollbar-thin">{result}</p>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-ink-light-muted dark:text-ink-dark-muted">
              <FiCode size={28} className="mb-3 opacity-50" />
              <p className="text-sm max-w-xs">
                Paste some code and hit Analyze — the explanation will show up here.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}