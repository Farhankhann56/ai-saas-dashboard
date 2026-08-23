import { useState } from 'react';
import { FiCopy, FiMail } from 'react-icons/fi';
import { emailWriterApi } from '../api/emailWriterApi';
import { useNotification } from '../../../context/NotificationContext';
import Card from '../../../components/common/Card/Card';
import Select from '../../../components/common/Select/Select';
import Button from '../../../components/common/Button/Button';

const EMAIL_TYPES = [
  { value: 'professional', label: 'Professional Email' },
  { value: 'internship', label: 'Internship Email' },
  { value: 'job_application', label: 'Job Application' },
  { value: 'leave_request', label: 'Leave Request' },
  { value: 'business', label: 'Business Email' },
];

const TONES = [
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'formal', label: 'Formal' },
  { value: 'casual', label: 'Casual' },
];

export default function AiEmailWriter() {
  const { success, error: notifyError } = useNotification();
  const [emailType, setEmailType] = useState('professional');
  const [tone, setTone] = useState('professional');
  const [keyPoints, setKeyPoints] = useState('');
  const [recipientContext, setRecipientContext] = useState('');
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!keyPoints.trim()) {
      notifyError('Add a few key points first — what should the email say?');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await emailWriterApi.generate({ emailType, tone, keyPoints, recipientContext });
      setResult(response.data.result);
    } catch (err) {
      notifyError(err.message || 'Could not generate the email. Please try again.');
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
        <h1 className="text-xl">Email Writer</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Pick a type, add your key points, get a send-ready email.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Form */}
        <Card padding="lg" className="space-y-4 h-fit">
          <Select label="Email type" options={EMAIL_TYPES} value={emailType} onChange={(e) => setEmailType(e.target.value)} />
          <Select label="Tone" options={TONES} value={tone} onChange={(e) => setTone(e.target.value)} />

          <div>
            <label htmlFor="recipientContext" className="block text-sm font-medium mb-1.5">
              Who is this for? <span className="text-ink-light-muted dark:text-ink-dark-muted font-normal">(optional)</span>
            </label>
            <input
              id="recipientContext"
              value={recipientContext}
              onChange={(e) => setRecipientContext(e.target.value)}
              placeholder="e.g. my manager Sara, HR at a tech startup"
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3.5 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="keyPoints" className="block text-sm font-medium mb-1.5">Key points</label>
            <textarea
              id="keyPoints"
              rows={6}
              value={keyPoints}
              onChange={(e) => setKeyPoints(e.target.value)}
              placeholder="e.g. requesting 3 days off starting Monday, will hand off tasks before leaving"
              className="w-full resize-y rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised px-3.5 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <Button variant="primary" className="w-full" isLoading={isGenerating} onClick={handleGenerate}>
            Generate email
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
              <FiMail size={28} className="mb-3 opacity-50" />
              <p className="text-sm max-w-xs">
                Your generated email will show up here — fill in the form and hit Generate.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
