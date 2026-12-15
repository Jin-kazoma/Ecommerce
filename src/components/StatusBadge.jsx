// Small label for an order status or payment status
function StatusBadge({ value }) {
  const slug = String(value).toLowerCase().replace(/\s+/g, '-')
  return <span className={`ord-badge ord-badge--${slug}`}>{value}</span>
}

export default StatusBadge