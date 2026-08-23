import { useEffect, useState } from 'react';
import { FiClock, FiEye, FiSearch, FiTrash2 } from 'react-icons/fi';
import { adminPromptHistoryApi } from '../api/adminPromptHistoryApi';
import { useNotification } from '../../../../context/NotificationContext';
import { useDebounce } from '../../../../hooks/useDebounce';
import { usePagination } from '../../../../hooks/usePagination';
import { AI_TOOLS, AI_TOOL_LABELS } from '../../../../constants/aiTools.constants';
import { formatRelativeTime } from '../../../../utils/formatDate';
import Card from '../../../../components/common/Card/Card';
import Select from '../../../../components/common/Select/Select';
import Badge from '../../../../components/common/Badge/Badge';
import Modal from '../../../../components/common/Modal/Modal';
import Spinner from '../../../../components/common/Spinner/Spinner';
import Button from '../../../../components/common/Button/Button';

const TOOL_OPTIONS = [
  { value: '', label: 'All tools' },
  ...Object.values(AI_TOOLS).map((tool) => ({ value: tool, label: AI_TOOL_LABELS[tool] })),
];

export default function PromptHistory() {
  const { success, error: notifyError } = useNotification();
  const pagination = usePagination(10);
  const [search, setSearch] = useState('');
  const [tool, setTool] = useState('');
  const [entries, setEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeEntry, setActiveEntry] = useState(null);
  const [confirmingId, setConfirmingId] = useState(null);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    pagination.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, tool]);

  useEffect(() => {
    setIsLoading(true);
    adminPromptHistoryApi
      .list({ tool: tool || undefined, search: debouncedSearch || undefined, page: pagination.page, limit: pagination.pageSize })
      .then((res) => {
        setEntries(res.data.items);
        pagination.setTotal(res.data.total);
      })
      .catch((err) => notifyError(err.message || 'Could not load prompt history.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, tool, pagination.page]);

  const handleDelete = async (id) => {
    try {
      await adminPromptHistoryApi.remove(id);
      setEntries((prev) => prev.filter((e) => e._id !== id));
      pagination.setTotal((t) => t - 1);
      success('Deleted.');
    } catch (err) {
      notifyError(err.message || 'Could not delete this entry.');
    } finally {
      setConfirmingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">Prompt History</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Every AI request across every user.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light-muted dark:text-ink-dark-muted" size={15} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompt, name, or email..."
            className="w-full rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised pl-9 pr-3 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
          />
        </div>
        <div className="sm:w-56">
          <Select options={TOOL_OPTIONS} value={tool} onChange={(e) => setTool(e.target.value)} />
        </div>
      </div>

      {/* List */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-ink-light-muted dark:text-ink-dark-muted">
          <FiClock size={28} className="mb-3 opacity-50" />
          <p className="text-sm">No requests found.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {entries.map((entry) => (
            <Card key={entry._id} padding="sm" className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <Badge variant="primary">{AI_TOOL_LABELS[entry.tool] ?? entry.tool}</Badge>
                  {entry.status === 'error' && <Badge variant="danger">Error</Badge>}
                  <span className="text-xs font-medium">{entry.user?.name}</span>
                  <span className="text-xs text-ink-light-muted dark:text-ink-dark-muted">{entry.user?.email}</span>
                  <span className="text-xs text-ink-light-muted dark:text-ink-dark-muted ml-auto">
                    {formatRelativeTime(entry.createdAt)}
                  </span>
                </div>
                <p className="text-sm truncate">{entry.prompt}</p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveEntry(entry)}
                  aria-label="View"
                  className="p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <FiEye size={16} />
                </button>

                {confirmingId === entry._id ? (
                  <div className="flex items-center gap-1">
                    <Button variant="danger" size="sm" onClick={() => handleDelete(entry._id)}>Delete</Button>
                    <Button variant="ghost" size="sm" onClick={() => setConfirmingId(null)}>Cancel</Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingId(entry._id)}
                    aria-label="Delete"
                    className="p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-danger/10 hover:text-danger transition-colors"
                  >
                    <FiTrash2 size={16} />
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={pagination.page <= 1} onClick={pagination.prevPage}>Previous</Button>
            <Button variant="secondary" size="sm" disabled={pagination.page >= pagination.totalPages} onClick={pagination.nextPage}>Next</Button>
          </div>
        </div>
      )}

      {/* Full entry modal */}
      <Modal isOpen={Boolean(activeEntry)} onClose={() => setActiveEntry(null)} title="Request detail">
        {activeEntry && (
          <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin">
            <div>
              <p className="text-xs font-medium text-ink-light-muted dark:text-ink-dark-muted mb-1">User</p>
              <p className="text-sm">{activeEntry.user?.name} — {activeEntry.user?.email}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-light-muted dark:text-ink-dark-muted mb-1">Prompt</p>
              <p className="text-sm whitespace-pre-wrap">{activeEntry.prompt}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-light-muted dark:text-ink-dark-muted mb-1">
                {activeEntry.status === 'error' ? 'Error' : 'Response'}
              </p>
              <p className="text-sm whitespace-pre-wrap">
                {activeEntry.status === 'error' ? activeEntry.errorMessage : activeEntry.response}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}