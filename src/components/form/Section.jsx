const Section = ({ title, children, description }) => {
    return (
        <div className="mb-8 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <div className="mb-5 pb-3 border-b border-slate-100">
                <h2 className="text-xl font-semibold text-slate-800">
                    {title}
                </h2>
                {description && (
                    <p className="text-sm text-slate-500 mt-1">{description}</p>
                )}
            </div>
            <div className="space-y-4">
                {children}
            </div>
        </div>
    );
};

export default Section;