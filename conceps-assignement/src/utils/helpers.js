
export const formatINR = (n) =>
  '₹' + Number(n).toLocaleString('en-IN');


export const renderStars = (rating) => {
  const full = Math.floor(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
};

export const truncate = (str, len = 60) =>
  str.length > len ? str.slice(0, len) + '…' : str;


export const statusBadgeClass = {
  Delivered: 'badge-success',
  Shipped: 'badge-info',
  Processing: 'badge-warning',
  Pending: 'badge-default',
  Cancelled: 'badge-danger',
  Active: 'badge-success',
  Inactive: 'badge-default',
};


export const paginate = (arr, page, perPage) => ({
  data: arr.slice((page - 1) * perPage, page * perPage),
  totalPages: Math.ceil(arr.length / perPage),
  total: arr.length,
});

export const uid = () => Math.random().toString(36).slice(2, 9);


export const initials = (name = '') =>
  name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'U';


const AVATAR_COLORS = [
  '#ff5c35', '#3b82f6', '#10b981', '#8b5cf6',
  '#f59e0b', '#ef4444', '#06b6d4', '#84cc16',
];
export const avatarColor = (name = '') => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
};
