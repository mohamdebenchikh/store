const ProductSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="aspect-3/4 bg-sand/10 border border-sand/20" />
      <div className="space-y-3">
        <div className="h-6 bg-sand/10 w-3/4" />
        <div className="h-4 bg-sand/10 w-1/2" />
        <div className="h-6 bg-sand/10 w-1/4 mt-4" />
      </div>
    </div>
  );
};

export default ProductSkeleton;
