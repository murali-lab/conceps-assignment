import { Search } from 'lucide-react';

export default function SearchBox({ value, onChange, placeholder = 'Search...', style }) {
  return (
    <div className="search-box" style={style}>
      <span className="search-box-icon">
        <Search size={15} />
      </span>
      <input
        className="search-input"
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
