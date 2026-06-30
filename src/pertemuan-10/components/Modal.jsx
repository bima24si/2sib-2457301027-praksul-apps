function Modal({ title, children }) {
  return (
    <div className="modal-preview">
      <div className="modal-box">
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  )
}

export default Modal
