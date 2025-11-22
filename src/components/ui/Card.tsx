interface CardProps {
  children: React.ReactNode;
  title?: string;
}

export const Card = ({ children, title }: CardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      {title && <h2 className="text-xl font-semibold text-slate-800 mb-4 pb-3 border-b border-slate-200">{title}</h2>}
      {children}
    </div>
  );
};
