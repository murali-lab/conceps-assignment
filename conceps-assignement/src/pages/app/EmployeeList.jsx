import { Pencil, Trash2, UserPlus } from 'lucide-react';
import { useMemo, useState } from 'react';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import Pagination from '../../components/common/Pagination';
import SearchBox from '../../components/common/SearchBox';
import { EMPLOYEES } from '../../utils/mockData';

const DEPTS = ['All', 'Engineering', 'Design', 'Marketing', 'Sales', 'Finance', 'HR'];
const PER_PAGE = 10;

export default function EmployeeList() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let d = EMPLOYEES;
    if (dept !== 'All') d = d.filter(e => e.department === dept);
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(e => e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q));
    }
    return d;
  }, [search, dept]);

  const rows = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSearch = (v) => { setSearch(v); setPage(1); };
  const handleDept = (d) => { setDept(d); setPage(1); };

  return (
    <>
      <PageHeader
        title="Employees"
        subtitle={`${filtered.length} employees found`}
        actions={
          <Button leftIcon={<UserPlus size={15} />} size="sm">
            Add Employee
          </Button>
        }
      />

      <div className="controls-row">
        <div className="controls-left">
          <SearchBox
            value={search}
            onChange={handleSearch}
            placeholder="Search by name or email…"
          />
          <div className="filter-tabs">
            {DEPTS.map(d => (
              <button
                key={d}
                className={`filter-tab ${dept === d ? 'active' : ''}`}
                onClick={() => handleDept(d)}
              >
                {d}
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
                <th>#</th>
                <th>Employee</th>
                <th>Department</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? rows.map(emp => (
                <tr key={emp.id}>
                  <td className="td-sub" style={{ fontSize: '0.78rem' }}>{emp.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <Avatar name={emp.name} size="sm" />
                      <div>
                        <div className="td-bold" style={{ fontSize: '0.875rem' }}>{emp.name}</div>
                        <div className="td-sub" style={{ fontSize: '0.75rem' }}>{emp.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{emp.department}</td>
                  <td className="td-sub">{emp.role}</td>
                  <td className="td-sub">{emp.joined}</td>
                  <td>
                    <Badge
                      variant={emp.status === 'Active' ? 'success' : 'default'}
                      dot
                    >
                      {emp.status}
                    </Badge>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="row-action-btn" title="Edit"><Pencil size={13} /></button>
                      <button className="row-action-btn danger" title="Delete"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={7} className="table-empty">No employees found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          totalPages={Math.ceil(filtered.length / PER_PAGE)}
          total={filtered.length}
          perPage={PER_PAGE}
          onChange={setPage}
        />
      </div>
    </>
  );
}
