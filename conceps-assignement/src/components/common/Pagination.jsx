import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export default function Pagination({ page, totalPages, total, perPage, onChange }) {
  if (totalPages <= 1) return null;

  const from = (page - 1) * perPage + 1;
  const to   = Math.min(page * perPage, total);

  const pages = [];
  const delta = 2;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
      pages.push(i);
    }
  }

  const withEllipsis = [];
  let prev = null;
  for (const p of pages) {
    if (prev !== null && p - prev > 1) withEllipsis.push('…');
    withEllipsis.push(p);
    prev = p;
  }

  return (
    <div className="pagination">
      <span className="pagination-info">
        Showing <strong>{from}–{to}</strong> of <strong>{total}</strong> results
      </span>
      <div className="pagination-controls">
        <button className="page-btn" onClick={() => onChange(1)} disabled={page === 1} title="First page">
          <ChevronsLeft size={14} />
        </button>
        <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page === 1} title="Previous">
          <ChevronLeft size={14} />
        </button>
        {withEllipsis.map((p, i) =>
          p === '…' ? (
            <span key={`e-${i}`} className="page-btn" style={{ cursor: 'default', border: 'none' }}>…</span>
          ) : (
            <button key={p} className={`page-btn ${page === p ? 'active' : ''}`} onClick={() => onChange(p)}>
              {p}
            </button>
          )
        )}
        <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page === totalPages} title="Next">
          <ChevronRight size={14} />
        </button>
        <button className="page-btn" onClick={() => onChange(totalPages)} disabled={page === totalPages} title="Last page">
          <ChevronsRight size={14} />
        </button>
      </div>
    </div>
  );
}
