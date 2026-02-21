import { avatarColor, initials } from '../../utils/helpers';
export default function Avatar({ src, name = '', size = 'md', className = '' }) {
  const sizeClass = size === 'sm' ? 'avatar-sm' : size === 'lg' ? 'avatar-lg' : size === 'xl' ? 'avatar-xl' : '';

  if (src) {
    return (
      <span className={`avatar ${sizeClass} ${className}`}>
        <img src={src} alt={name} />
      </span>
    );
  }

  return (
    <span
      className={`avatar ${sizeClass} ${className}`}
      style={{ background: avatarColor(name) }}
      title={name}
    >
      {initials(name)}
    </span>
  );
}
