import {
  ArrowRight,
  IndianRupeeIcon,
  RotateCcw,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BarChart from '../../components/charts/BarChart';
import LineChart from '../../components/charts/LineChart';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { formatINR, statusBadgeClass } from '../../utils/helpers';
import { ORDERS } from '../../utils/mockData';

const STATS = [
  {
    label: 'Total Revenue',
    value: '₹4,28,560',
    change: '+12%',
    up: true,
    icon: IndianRupeeIcon,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
  },
  {
    label: 'Total Orders',
    value: '1,284',
    change: '+8.2%',
    up: true,
    icon: ShoppingCart,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
  },
  {
    label: 'Active Users',
    value: '3,642',
    change: '+5.1%',
    up: true,
    icon: Users,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #0de1ec 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
  },
  {
    label: 'Returns',
    value: '48',
    change: '-2.4%',
    up: false,
    icon: RotateCcw,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #09ae90 100%)',
    iconBg: 'rgba(255,255,255,0.2)',
  },
];

const RECENT = ORDERS.slice(0, 6);

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <PageHeader
        title={`Good morning, ${user?.name || 'there'} 👋`}
        subtitle="Here's what's happening with your store today."
      />

      <div className="stats-grid stagger-children">
        {STATS.map(({ label, value, change, up, icon: Icon, gradient, iconBg }) => (
          <div
            key={label}
            className="stat-card-gradient animate-fadein"
            style={{ background: gradient }}
          >
            <div className="stat-card-top">
              <div className="stat-card-icon-gradient" style={{ background: iconBg }}>
                <Icon size={20} color="#fff" />
              </div>
              <span className="stat-change-gradient">
                {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {change}
              </span>
            </div>
            <div className="stat-value-gradient">{value}</div>
            <div className="stat-label-gradient">{label}</div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card chart-card-solid">
          <div className="chart-header">
            <div>
              <div className="chart-title">Monthly Revenue</div>
              <div className="chart-subtitle">Jan – Dec 2024</div>
            </div>
            <span className="chart-pill">2024</span>
          </div>
          <BarChart />
        </div>

        <div className="chart-card chart-card-solid">
          <div className="chart-header">
            <div>
              <div className="chart-title">Orders Trend</div>
              <div className="chart-subtitle">Last 7 days</div>
            </div>
            <span className="chart-pill">Week</span>
          </div>
          <LineChart />
        </div>
      </div>

      <div className="table-card table-card-solid">
        <div className="table-card-header">
          <div>
            <div className="table-card-title">Recent Orders</div>
            <div className="table-card-subtitle">
              Latest {RECENT.length} orders across all products
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight size={14} />}
            onClick={() => navigate('/orders')}
          >
            View All Orders
          </Button>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {RECENT.map(order => (
                <tr key={order.id}>
                  <td className="td-mono td-brand">{order.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Avatar name={order.customer} size="sm" />
                      <span className="td-bold">{order.customer}</span>
                    </div>
                  </td>
                  <td className="td-sub" style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {order.product}
                  </td>
                  <td className="td-bold">{formatINR(order.amount)}</td>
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
