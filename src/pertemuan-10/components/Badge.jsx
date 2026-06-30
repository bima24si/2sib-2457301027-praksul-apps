const types = {
  primary: 'badge-primary',
  info: 'badge-info',
  danger: 'badge-danger',
  success: 'badge-success',
}

function Badge({ children, type = 'primary' }) {
  return <span className={`badge ${types[type]}`}>{children}</span>
}

export default Badge
