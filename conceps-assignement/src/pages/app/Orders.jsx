import { Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import Pagination from '../../components/common/Pagination';
import SearchBox from '../../components/common/SearchBox';
import { formatINR, statusBadgeClass } from '../../utils/helpers';
import { ORDERS } from '../../utils/mockData';

const STATUS_FILTERS = ['All', 'Delivered', 'Processing', 'Shipped', 'Pending', 'Cancelled'];
const PER_PAGE = 10;

export default function Orders() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let data = ORDERS;
    if (status !== 'All') data = data.filter(o => o.status === status);
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(o =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q)
      );
    }
    return data;
  }, [search, status]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const rows = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSearch = (v) => { setSearch(v); setPage(1); };
  const handleStatus = (s) => { setStatus(s); setPage(1); };

  return (
    <>
      <PageHeader
        title="Orders"
        subtitle={`${filtered.length} orders found`}
        actions={
          <Button variant="outline" size="sm" leftIcon={<Download size={14} />}>
            Export CSV
          </Button>
        }
      />

      <div className="controls-row">
        <div className="controls-left">
          <SearchBox
            value={search}
            onChange={handleSearch}
            placeholder="Search orders, customers…"
          />
          <div className="filter-tabs">
            {STATUS_FILTERS.map(s => (
              <button
                key={s}
                className={`filter-tab ${status === s ? 'active' : ''}`}
                onClick={() => handleStatus(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? rows.map(order => (
                <tr key={order.id}>
                  <td className="td-mono td-brand">{order.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <Avatar name={order.customer} size="sm" />
                      <span className="td-bold">{order.customer}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <img
                        src={order.productImg}
                        alt=""
                        style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }}
                      />
                      <span className="td-sub truncate" style={{ maxWidth: 160 }}>{order.product}</span>
                    </div>
                  </td>
                  <td className="td-sub">{order.qty}</td>
                  <td className="td-bold">{formatINR(order.amount * order.qty)}</td>
                  <td>
                    <Badge
                      variant={statusBadgeClass[order.status]?.replace('badge-', '') || 'default'}
                      dot
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td className="td-sub">{order.date}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="table-empty">No orders found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          totalPages={totalPages}
          total={filtered.length}
          perPage={PER_PAGE}
          onChange={setPage}
        />
      </div>
    </>
  );
}
