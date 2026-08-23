import { useMemo, useState } from 'react';
import { appConfig } from '../config/app.config';

/**
 * Local pagination state helper (page/pageSize/total) for any list that's
 * paginated server-side (History, Admin User Management, Prompt Library...).
 */
export function usePagination(initialPageSize = appConfig.pagination.defaultPageSize) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(0);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / pageSize)), [total, pageSize]);

  return {
    page,
    pageSize,
    total,
    totalPages,
    setPage,
    setPageSize,
    setTotal,
    nextPage: () => setPage((p) => Math.min(p + 1, totalPages)),
    prevPage: () => setPage((p) => Math.max(p - 1, 1)),
    reset: () => setPage(1),
  };
}
