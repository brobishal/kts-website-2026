const NewsAndEventSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 padding-xy">
      {[...Array(6)].map((_, idx) => (
        <div key={idx} className="animate-pulse">
          <div className="w-full h-[350px] bg-gray-300 rounded-3xl" />
          <div className="w-3/4 h-6 mt-4 bg-gray-300 rounded" />
        </div>
      ))}
    </div>
  );
};

export default NewsAndEventSkeleton;