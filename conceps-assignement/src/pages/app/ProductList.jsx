import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import PageHeader from '../../components/common/PageHeader';
import Pagination from '../../components/common/Pagination';
import SearchBox from '../../components/common/SearchBox';
import { formatINR, renderStars } from '../../utils/helpers';
import { PRODUCTS } from '../../utils/mockData';

const CATEGORIES = ['All', 'Laptops', 'Phones', 'Audio', 'Tablets', 'TV', 'Accessories', 'Monitors'];
const PER_PAGE = 8;

export default function ProductList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let d = PRODUCTS;
    if (cat !== 'All') d = d.filter(p => p.category === cat);
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') d = [...d].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') d = [...d].sort((a, b) => b.price - a.price);
    if (sort === 'rating') d = [...d].sort((a, b) => b.rating - a.rating);
    return d;
  }, [search, cat, sort]);

  const rows = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSearch = (v) => { setSearch(v); setPage(1); };
  const handleCat = (c) => { setCat(c); setPage(1); };

  return (
    <>
      <PageHeader
        title="Products"
        subtitle={`${filtered.length} products available`}
      />

      <div className="controls-row">
        <div className="controls-left">
          <SearchBox
            value={search}
            onChange={handleSearch}
            placeholder="Search products or brands…"
          />
          <div className="filter-tabs">
            {CATEGORIES.map(c => (
              <button
                key={c}
                className={`filter-tab ${cat === c ? 'active' : ''}`}
                onClick={() => handleCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="controls-right">
          <select
            className="form-input"
            style={{ width: 180, height: 38 }}
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {rows.length > 0 ? rows.map(product => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => navigate(`/products/${product.id}`, { state: { product } })}
          >
            <div className="product-card-image">
              <img src={product.image} alt={product.name} loading="lazy" />
              {product.stock < 10 && (
                <div className="product-stock-badge">
                  <Badge variant="warning">Low Stock</Badge>
                </div>
              )}
              {product.tags.includes('New') && (
                <div className="product-stock-badge" style={{ right: 'auto', left: 'var(--space-3)' }}>
                  <Badge variant="info">New</Badge>
                </div>
              )}
            </div>
            <div className="product-card-body">
              <div className="product-brand">{product.brand}</div>
              <div className="product-name">{product.name}</div>
              <div className="product-desc">{product.desc}</div>
              <div className="product-rating-row">
                <span className="stars">{renderStars(product.rating)}</span>
                <span className="rating-score">{product.rating}</span>
                <span className="rating-count">({product.reviews.toLocaleString()})</span>
              </div>
              <div className="product-card-footer">
                <div>
                  <div className="product-price">{formatINR(product.price)}</div>
                  {product.originalPrice > product.price && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-sub)', textDecoration: 'line-through' }}>
                      {formatINR(product.originalPrice)}
                    </div>
                  )}
                </div>
                <Button
                  size="sm"
                  onClick={e => { e.stopPropagation(); navigate(`/products/${product.id}`, { state: { product } }); }}
                >
                  View
                </Button>
              </div>
            </div>
          </div>
        )) : (
          <div className="empty-state" style={{ gridColumn: '1/-1', textAlign: 'center', padding: 'var(--space-16)', color: 'var(--text-sub)' }}>
            No products found
          </div>
        )}
      </div>

      <Pagination
        page={page}
        totalPages={Math.ceil(filtered.length / PER_PAGE)}
        total={filtered.length}
        perPage={PER_PAGE}
        onChange={setPage}
      />
    </>
  );
}
