import Sidebar from "../feature/admin/layouts/siderbar/Sidebar";
import Header from "../feature/admin/layouts/header/Header";
const RootLayout = ({ children }) => {
  return (
    <div className="w-full h-screen ">
      {/* //sidebar and rightside */}
      <div className="grid xl:grid-cols-[200px_1fr] grid-cols-[150px_1fr]">
        <Sidebar />
        <div className="flex flex-col w-full h-screen">
          <Header />
          <div id="content" className="w-full h-full p-5 overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RootLayout;
