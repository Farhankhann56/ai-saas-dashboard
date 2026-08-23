import { useState } from 'react';
import { FiCopy, FiEdit3 } from 'react-icons/fi';
import { contentWriterApi } from '../api/contentWriterApi';
import { useNotification } from '../../../context/NotificationContext';
import Card from '../../../components/common/Card/Card';
import Select from '../../../components/common/Select/Select';
import Button from '../../../components/common/Button/Button';

const CONTENT_TYPES = [
  { value: 'blog_post', label: 'Blog Post' },
  { value: 'linkedin_post', label: 'LinkedIn Post' },
  { value: 'instagram_caption', label: 'Instagram Caption' },
  { value: 'product_description', label: 'Product Description' },
  { value: 'website_content', label: 'Website Content' },
];

const TONES = [
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'formal', label: 'Formal' },
  { value: 'casual', label: 'Casual' },
  { value: 'persuasive', label: 'Persuasive' },
  { value: 'playful', label: 'Playful' },
];

const LENGTHS = [
  { value: 'short', label: 'Short (~100-150 words)' },
  { value: 'medium', label: 'Medium (~300-400 words)' },
  { value: 'long', label: 'Long (~600-800 words)' },
];

export default function AiContentWriter() {
  const { success, error: notifyError } = useNotification();
  const [contentType, setContentType] = useState('blog_post');
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');
  const [keywords, setKeywords] = useState('');
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      notifyError('Add a topic first — what should this be about?');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await contentWriterApi.generate({ contentType, topic, tone, length, keywords });
      setResult(response.data.result);
    } catch (err) {
      notifyError(err.message || 'Could not generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    success('Copied to clipboard.');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">Content Writer</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Blog posts, social captions, product copy — pick a type and a topic.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <Card padding="lg" className="space-y-4 h-fit">
          <Select label="Content type" options={CONTENT_TYPES} value={contentType} onChange={(e) => setContentType(e.target.value)} />

          <div className="grid grid-cols-2 gap-3">
            <Select label="Tone" options={TONES} value={tone} onChange={(e) => setTone(e.target.value)} />
            <Select label="Length" options={LENGTHS} value={length} onChange={(e) => setLength(e.target.value)} />
          </div>

          <div>
            <label htmlFor="topic" className="block text-sm font-medium mb-1.5">Topic</label>
            <textarea
              id="topic"
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. our new AI dashboard launch, aimed at small business owners"
              className="w-full resize-y rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3.5 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="keywords" className="block text-sm font-medium mb-1.5">
              Keywords <span className="text-ink-light-muted dark:text-ink-dark-muted font-normal">(optional)</span>
            </label>
            <input
              id="keywords"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. AI tools, productivity, small business"
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3.5 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <Button variant="primary" className="w-full" isLoading={isGenerating} onClick={handleGenerate}>
            Generate content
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
              <FiEdit3 size={28} className="mb-3 opacity-50" />
              <p className="text-sm max-w-xs">
                Your generated content will show up here — fill in the form and hit Generate.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}