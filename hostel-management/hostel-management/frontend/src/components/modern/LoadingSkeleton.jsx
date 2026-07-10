import { motion } from 'framer-motion';

export const HostelCardSkeleton = () => (
  <div className="glass-card overflow-hidden">
    <div className="shimmer h-56 w-full" />
    <div className="p-6 space-y-4">
      <div className="shimmer h-6 w-3/4 rounded" />
      <div className="shimmer h-4 w-1/2 rounded" />
      <div className="shimmer h-16 w-full rounded" />
      <div className="flex justify-between items-center">
        <div className="shimmer h-8 w-24 rounded" />
        <div className="shimmer h-10 w-32 rounded-xl" />
      </div>
    </div>
  </div>
);

export const LoadingSpinner = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className="flex items-center justify-center p-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className={`${sizes[size]} border-4 border-blue-200 border-t-blue-600 rounded-full`}
      />
    </div>
  );
};

export const PageLoader = () => (
  <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center z-50">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="text-center"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
      />
      <p className="text-slate-600 font-medium">Loading...</p>
    </motion.div>
  </div>
);
