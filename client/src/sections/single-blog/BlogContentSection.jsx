const BlogContentSection = ({ isloading, content }) => {
  return (
    <div className="w-full padding-xy" id="content">
      {isloading ? (
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="w-3/4 h-6 mb-4 bg-gray-300 rounded"></div>

          {[...Array(1)].map((_, index) => (
            <div key={index} className="mb-6">
              <div className="w-1/2 h-5 mb-2 bg-gray-300 rounded"></div>
              <div className="space-y-2">
                <div className="w-full h-4 bg-gray-200 rounded"></div>
                <div className="w-11/12 h-4 bg-gray-200 rounded"></div>
                <div className="w-5/6 h-4 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}

          <div className="w-2/3 h-10 mt-10 bg-gray-300 rounded"></div>
        </div>
      ) : (
        <div
          className="flex flex-col gap-3 font-light md:gap-4"
          dangerouslySetInnerHTML={{ __html: content }}
        ></div>
      )}
    </div>
  );
};

export default BlogContentSection;
