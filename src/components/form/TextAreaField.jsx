const TextAreaField = ({ label, ...props }) => {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {label}
            </label>
            <textarea
                {...props}
                rows="4"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 resize-y h-100"
            />
        </div>
    );
};

export default TextAreaField;