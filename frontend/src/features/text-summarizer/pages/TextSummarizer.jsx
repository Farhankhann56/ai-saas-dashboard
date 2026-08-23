import { useState } from 'react';
import { FiCopy, FiFileText } from 'react-icons/fi';
import { summarizerApi } from '../api/summarizerApi';
import { useNotification } from '../../../context/NotificationContext';
import Card from '../../../components/common/Card/Card';
import Select from '../../../components/common/Select/Select';
import Button from '../../../components/common/Button/Button';

const FORMATS = [
  { value: 'summary', label: 'Summary (paragraphs)' },
  { value: 'bullet_points', label: 'Bullet points' },
  { value: 'key_takeaways', label: 'Key takeaways' },
];

// Sample text so the tool can be tried instantly without hunting for
// something to paste. Kept short enough to summarize quickly, long enough
// to actually demonstrate the feature.
const EXAMPLE_TEXT = `Remote work has changed how most companies think about office space. A recent survey of 500 mid-sized businesses found that 68% now offer some form of hybrid schedule, up from just 22% four years ago. The most commonly cited reason was employee retention — companies that dropped hybrid options saw resignation rates nearly double within the following year.

However, the same survey found that fully remote teams reported more difficulty with onboarding new hires. Managers said it took an average of six weeks longer for a new employee to feel "fully ramped up" compared to teams that met in person at least twice a week. To address this, several companies have started requiring new hires to spend their first 30 days in the office regardless of the team's normal policy.

Cost savings remain a major factor as well. Businesses that reduced their office footprint by at least 30% reported average annual savings of $4,200 per employee, primarily from reduced real estate and utility costs. That said, a smaller number of companies reported spending more overall once they factored in stipends for home office equipment and co-working memberships for employees who wanted an alternative to working from home.

Looking ahead, most executives surveyed expect hybrid arrangements to remain the default for at least the next five years, with fully remote and fully in-office setups both becoming less common than they were in the years immediately following the shift to remote work.`;

export default function TextSummarizer() {
  const { success, error: notifyError } = useNotification();
  const [format, setFormat] = useState('summary');
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);

  const charCount = text.length;

  const handleUseExample = () => {
    setText(EXAMPLE_TEXT);
    setResult('');
  };

  const handleSummarize = async () => {
    if (text.trim().length < 50) {
      notifyError('Paste a bit more text — at least 50 characters — so there is something to summarize.');
      return;
    }

    setIsSummarizing(true);
    try {
      const response = await summarizerApi.summarize({ format, text });
      setResult(response.data.result);
    } catch (err) {
      notifyError(err.message || 'Could not summarize the text. Please try again.');
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    success('Copied to clipboard.');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">Text Summarizer</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Paste an article, report, or transcript — get it down to what matters.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <Card padding="lg" className="space-y-4 h-fit">
          <Select label="Output format" options={FORMATS} value={format} onChange={(e) => setFormat(e.target.value)} />

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="text" className="block text-sm font-medium">Text to summarize</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleUseExample}
                  className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Try example text
                </button>
                <span className="text-xs text-ink-light-muted dark:text-ink-dark-muted">
                  {charCount.toLocaleString()} / 20,000
                </span>
              </div>
            </div>
            <textarea
              id="text"
              rows={14}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste the text you want summarized here..."
              maxLength={20000}
              className="w-full resize-y rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3.5 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <Button variant="primary" className="w-full" isLoading={isSummarizing} onClick={handleSummarize}>
            Summarize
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
              <FiFileText size={28} className="mb-3 opacity-50" />
              <p className="text-sm max-w-xs">
                Paste some text and hit Summarize — the result will show up here.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}