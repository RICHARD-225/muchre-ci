function ButtonPrimary({ children, onClick, className = '', type = 'button', disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 bg-[#1E90FF] text-white rounded-lg font-semibold hover:bg-blue-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-md ${className}`}
    >
      {children}
    </button>
  )
}

export default ButtonPrimary

