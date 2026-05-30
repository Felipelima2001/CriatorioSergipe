function LoadingSpinner() {
  return (
    <div className="flex h-full items-center justify-center py-10">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-primary"></div>
    </div>
  );
}

export default LoadingSpinner;
