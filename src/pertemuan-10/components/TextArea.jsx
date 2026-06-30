function TextArea({ label, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea rows="4" placeholder={placeholder}></textarea>
    </label>
  )
}

export default TextArea
