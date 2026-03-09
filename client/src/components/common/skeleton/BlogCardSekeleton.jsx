
const BlogCardSekeleton = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl animate-pulse bg-gray-200 h-[350px] w-full">
      <div className="absolute bottom-0 w-full px-7 py-40 bg-gradient-to-t from-gray-300 to-transparent h-[10%] rounded-2xl">
        <div className="w-3/4 h-6 mb-2 bg-gray-300 rounded" />
        <div className="w-1/2 h-4 bg-gray-300 rounded" />
      </div>
    </div>
  );
};

export default BlogCardSekeleton;
