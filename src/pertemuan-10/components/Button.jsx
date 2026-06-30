const types = {
  primary: 'button-primary',
  secondary: 'button-secondary',
  danger: 'button-danger',
  success: 'button-success',
}

function Button({ children, type = 'primary' }) {
  return (
    <button type="button" className={`btn ${types[type]}`}>
      {children}
    </button>
  )
}

export default Button
