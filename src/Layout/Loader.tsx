import React from "react";

interface LoaderProps {
  loading: boolean;
  message?: string;
}

const Loader: React.FC<LoaderProps> = ({ loading, message = "Loading..." }) => {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity duration-300">
      <div className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xl flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-[var(--color-primary-200)] border-t-[var(--color-primary-600)] rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-[var(--text-main)]">{message}</p>
      </div>
    </div>
  );
};

export default Loader;
