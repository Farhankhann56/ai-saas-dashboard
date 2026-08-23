import { useEffect, useState } from 'react';
import { FiSearch, FiTrash2, FiUsers } from 'react-icons/fi';
import { userManagementApi } from '../api/userManagementApi';
import { useAuth } from '../../../auth/hooks/useAuth';
import { useNotification } from '../../../../context/NotificationContext';
import { useDebounce } from '../../../../hooks/useDebounce';
import { usePagination } from '../../../../hooks/usePagination';
import { formatDate } from '../../../../utils/formatDate';
import Card from '../../../../components/common/Card/Card';
import Select from '../../../../components/common/Select/Select';
import Badge from '../../../../components/common/Badge/Badge';
import Switch from '../../../../components/common/Switch/Switch';
import Spinner from '../../../../components/common/Spinner/Spinner';
import Button from '../../../../components/common/Button/Button';

const ROLE_FILTER_OPTIONS = [
  { value: '', label: 'All roles' },
  { value: 'user', label: 'User' },
  { value: 'admin', label: 'Admin' },
];

const ROLE_SELECT_OPTIONS = [
  { value: 'user', label: 'User' },
  { value: 'admin', label: 'Admin' },
];

export default function UserManagement() {
  const { user: currentUser } = useAuth();
  const { success, error: notifyError } = useNotification();
  const pagination = usePagination(10);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [confirmingId, setConfirmingId] = useState(null);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    pagination.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, roleFilter]);

  const loadUsers = () => {
    setIsLoading(true);
    userManagementApi
      .list({ search: debouncedSearch || undefined, role: roleFilter || undefined, page: pagination.page, limit: pagination.pageSize })
      .then((res) => {
        setUsers(res.data.items);
        pagination.setTotal(res.data.total);
      })
      .catch((err) => notifyError(err.message || 'Could not load users.'))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, roleFilter, pagination.page]);

  const handleRoleChange = async (userId, role) => {
    try {
      await userManagementApi.update(userId, { role });
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role } : u)));
      success('Role updated.');
    } catch (err) {
      notifyError(err.message || 'Could not update role.');
    }
  };

  const handleActiveToggle = async (userId, isActive) => {
    try {
      await userManagementApi.update(userId, { isActive });
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, isActive } : u)));
      success(isActive ? 'User activated.' : 'User deactivated.');
    } catch (err) {
      notifyError(err.message || 'Could not update status.');
    }
  };

  const handleDelete = async (userId) => {
    try {
      await userManagementApi.remove(userId);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      pagination.setTotal((t) => t - 1);
      success('User deleted.');
    } catch (err) {
      notifyError(err.message || 'Could not delete this user.');
    } finally {
      setConfirmingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">User Management</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Search, change roles, and manage account access.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light-muted dark:text-ink-dark-muted" size={15} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised pl-9 pr-3 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
          />
        </div>
        <div className="sm:w-48">
          <Select options={ROLE_FILTER_OPTIONS} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-ink-light-muted dark:text-ink-dark-muted">
          <FiUsers size={28} className="mb-3 opacity-50" />
          <p className="text-sm">No users found.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {users.map((u) => {
            const isSelf = u._id === currentUser?.id;
            return (
              <Card key={u._id} padding="sm" className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-[160px]">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{u.name}</p>
                    {isSelf && <Badge variant="neutral">You</Badge>}
                    {!u.isActive && <Badge variant="danger">Deactivated</Badge>}
                  </div>
                  <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted truncate">{u.email}</p>
                </div>

                <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted w-28 shrink-0">
                  Joined {formatDate(u.createdAt, { dateStyle: 'medium' })}
                </p>

                <div className="w-32 shrink-0">
                  <Select
                    options={ROLE_SELECT_OPTIONS}
                    value={u.role}
                    disabled={isSelf}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                  />
                </div>

                <Switch
                  checked={u.isActive}
                  onChange={(next) => !isSelf && handleActiveToggle(u._id, next)}
                  label="Active"
                />

                {confirmingId === u._id ? (
                  <div className="flex items-center gap-1">
                    <Button variant="danger" size="sm" onClick={() => handleDelete(u._id)}>Delete</Button>
                    <Button variant="ghost" size="sm" onClick={() => setConfirmingId(null)}>Cancel</Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isSelf}
                    onClick={() => setConfirmingId(u._id)}
                    aria-label="Delete user"
                    className="p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-danger/10 hover:text-danger transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  >
                    <FiTrash2 size={16} />
                  </button>
                )}
              </Card>
            );
          })}
        </div>
      )}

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
    </div>
  );
}