function InputField({ label, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type="text" placeholder={placeholder} />
    </label>
  )
}

export default InputField
