import { useEffect, useState } from 'react';
import { FiBookOpen, FiCopy } from 'react-icons/fi';
import { promptLibraryApi } from '../api/promptLibraryApi';
import { useNotification } from '../../../context/NotificationContext';
import Card from '../../../components/common/Card/Card';
import Badge from '../../../components/common/Badge/Badge';
import Modal from '../../../components/common/Modal/Modal';
import Button from '../../../components/common/Button/Button';
import Spinner from '../../../components/common/Spinner/Spinner';

export default function PromptLibrary() {
  const { success, error: notifyError } = useNotification();
  const [categories, setCategories] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTemplate, setActiveTemplate] = useState(null);

  useEffect(() => {
    promptLibraryApi
      .listCategories()
      .then((res) => setCategories(res.data))
      .catch((err) => notifyError(err.message || 'Could not load categories.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setIsLoading(true);
    promptLibraryApi
      .listTemplates(selectedCategoryId)
      .then((res) => setTemplates(res.data))
      .catch((err) => notifyError(err.message || 'Could not load templates.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategoryId]);

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text);
    success('Copied — paste it into any AI tool.');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">Prompt Library</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Starting points for when you&apos;re not sure what to ask.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setSelectedCategoryId(null)}
          className={`text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
            selectedCategoryId === null
              ? 'bg-primary-500 border-primary-500 text-white'
              : 'border-border-light dark:border-border-dark text-ink-light-muted dark:text-ink-dark-muted hover:border-primary-400'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category._id}
            type="button"
            onClick={() => setSelectedCategoryId(category._id)}
            className={`text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
              selectedCategoryId === category._id
                ? 'bg-primary-500 border-primary-500 text-white'
                : 'border-border-light dark:border-border-dark text-ink-light-muted dark:text-ink-dark-muted hover:border-primary-400'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Template grid */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : templates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-ink-light-muted dark:text-ink-dark-muted">
          <FiBookOpen size={28} className="mb-3 opacity-50" />
          <p className="text-sm">No templates in this category yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <Card
              key={template._id}
              hoverable
              padding="md"
              className="cursor-pointer"
              onClick={() => setActiveTemplate(template)}
            >
              {template.categoryId?.name && (
                <Badge variant="primary" className="mb-2.5">{template.categoryId.name}</Badge>
              )}
              <h3 className="text-sm font-semibold mb-1.5">{template.title}</h3>
              <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted line-clamp-3">
                {template.templateText}
              </p>
            </Card>
          ))}
        </div>
      )}

      {/* Full template modal */}
      <Modal
        isOpen={Boolean(activeTemplate)}
        onClose={() => setActiveTemplate(null)}
        title={activeTemplate?.title}
      >
        {activeTemplate && (
          <div>
            <p className="text-sm whitespace-pre-wrap leading-relaxed mb-5 max-h-64 overflow-y-auto scrollbar-thin">
              {activeTemplate.templateText}
            </p>
            <Button
              variant="primary"
              className="w-full"
              leftIcon={<FiCopy size={15} />}
              onClick={() => handleCopy(activeTemplate.templateText)}
            >
              Copy to clipboard
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}