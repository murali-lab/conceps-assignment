import { CheckCircle, Heart, RotateCcw, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { formatINR, renderStars } from '../../utils/helpers';
import { PRODUCTS } from '../../utils/mockData';

const REVIEWS = [
  { name: 'Arjun Sharma', rating: 5, comment: 'Absolutely love it! Worth every rupee. The performance is stellar.', date: 'Jan 2025' },
  { name: 'Priya Nair', rating: 4, comment: 'Great build quality. Minor warmth under load but otherwise perfect.', date: 'Dec 2024' },
  { name: 'Rahul Mehta', rating: 5, comment: 'The best product in its class. Highly recommended to everyone!', date: 'Nov 2024' },
];

const TABS = ['Overview', 'Specifications', 'Reviews'];

export default function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product || PRODUCTS[0];

  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('Overview');
  const [qty, setQty] = useState(1);
  const [inCart, setInCart] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--text-sub)' }}>
        <p>Product not found.</p>
        <Button style={{ marginTop: 'var(--space-5)' }} onClick={() => navigate('/products')}>
          Browse Products
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    setInCart(true);
    setTimeout(() => setInCart(false), 2500);
  };

  return (
    <>
      <nav className="breadcrumb">
        <Link to="/products" className="breadcrumb-link">Products</Link>
        <span className="breadcrumb-sep">›</span>
        <span>{product.category}</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className="product-detail-layout">
        <div className="product-detail-gallery">
          <div className="product-detail-main-img">
            <img src={product.images[activeImg]} alt={product.name} />
          </div>
          <div className="product-detail-thumbs">
            {product.images.map((img, i) => (
              <div
                key={i}
                className={`product-thumb ${i === activeImg ? 'active' : ''}`}
                onClick={() => setActiveImg(i)}
              >
                <img src={img} alt={`View ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="product-detail-info">
          <div>
            <div className="product-brand" style={{ fontSize: '0.78rem', marginBottom: 'var(--space-2)' }}>
              {product.brand}
            </div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.2, marginBottom: 'var(--space-4)' }}>
              {product.name}
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <span className="stars" style={{ fontSize: '1rem' }}>{renderStars(product.rating)}</span>
            <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{product.rating}</span>
            <span style={{ color: 'var(--text-sub)', fontSize: '0.82rem' }}>
              ({product.reviews.toLocaleString()} reviews)
            </span>
            {product.tags.map(t => (
              <Badge key={t} variant={t === 'New' ? 'info' : t === 'Low Stock' ? 'warning' : 'success'}>
                {t}
              </Badge>
            ))}
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
            {product.desc}
          </p>

          <div>
            <div className="product-detail-price">{formatINR(product.price)}</div>
            {product.originalPrice > product.price && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginTop: 4 }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-sub)', textDecoration: 'line-through' }}>
                  {formatINR(product.originalPrice)}
                </span>
                <Badge variant="success">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </Badge>
              </div>
            )}
          </div>

          <div>
            <Badge
              variant={product.stock > 10 ? 'success' : 'warning'}
              dot
            >
              {product.stock > 10 ? `In Stock (${product.stock} units)` : `Low Stock — ${product.stock} left`}
            </Badge>
          </div>

          <div className="qty-row">
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Qty
            </span>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-value">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button
              size="lg"
              leftIcon={inCart ? <CheckCircle size={18} /> : <ShoppingCart size={18} />}
              variant={inCart ? 'secondary' : 'primary'}
              onClick={handleAddToCart}
              style={{ flex: 1, minWidth: 160 }}
            >
              {inCart ? 'Added to Cart!' : 'Add to Cart'}
            </Button>
            <Button
              size="lg"
              variant={inWishlist ? 'secondary' : 'outline'}
              onClick={() => setInWishlist(w => !w)}
              style={{ flex: '0 0 auto' }}
            >
              <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
            </Button>
          </div>

          <div className="product-features-list">
            {[
              { icon: Truck, text: 'Free delivery on orders above ₹499' },
              { icon: RotateCcw, text: '10-day hassle-free returns' },
              { icon: ShieldCheck, text: '1 year manufacturer warranty' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="product-feature-item">
                <Icon size={15} style={{ color: 'var(--brand)', flexShrink: 0 }} />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="tab-nav">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="card card-padded">
        {activeTab === 'Overview' && (
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.8 }}>
            <p>
              The <strong>{product.name}</strong> by <strong>{product.brand}</strong> is a
              premium-tier {product.category.toLowerCase()} engineered for professionals and
              power users. Every element has been meticulously crafted to deliver a superior
              experience in every use case.
            </p>
            <p style={{ marginTop: 'var(--space-4)' }}>
              {product.desc} This product represents the pinnacle of {product.brand}'s
              engineering excellence, combining cutting-edge technology with elegant design to
              deliver a product that exceeds expectations on every front.
            </p>
          </div>
        )}

        {activeTab === 'Specifications' && (
          <div className="specs-list">
            {[
              ['Brand', product.brand],
              ['Model', product.name],
              ['Category', product.category],
              ['Rating', `${product.rating} / 5 (${product.reviews.toLocaleString()} reviews)`],
              ['Price', formatINR(product.price)],
              ['Stock', `${product.stock} units available`],
              ['Warranty', '1 Year manufacturer warranty'],
              ['Return Policy', '10-day easy returns'],
            ].map(([k, v]) => (
              <div key={k} className="spec-row">
                <span className="spec-key">{k}</span>
                <span className="spec-val">{v}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Reviews' && (
          <div className="reviews-list">
            {REVIEWS.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-header">
                  <Avatar name={r.name} size="md" />
                  <div className="review-meta">
                    <div className="review-name">{r.name}</div>
                    <div className="review-stars-row">
                      <span className="stars">{renderStars(r.rating)}</span>
                      <span className="review-date">{r.date}</span>
                    </div>
                  </div>
                </div>
                <p className="review-comment">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
