export default function InputField({ label, placeholder, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        type="number"
        step="0.01"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          p-3 rounded-xl border border-gray-200 
          bg-white/80 backdrop-blur-md 
          shadow-sm 
          focus:ring-2 focus:ring-blue-400 focus:border-blue-400 
          transition-all duration-150
        "
      />
    </div>
  );
}
