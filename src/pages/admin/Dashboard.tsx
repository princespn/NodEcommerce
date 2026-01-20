
import Leftbar from "../../components/admin/Leftbar";
import Product from "../../components/admin/Product";
import TopMenue from "../../components/admin/TopMenue";

const Dashboard = () => {
  return (
    <>   
    <div className="flex">
      <TopMenue/>

    <div className="w-14 flex-one">

      <Leftbar/>
      </div>
      <div className="w-32 flex-one"></div>
      <div className="w-64 flex-1">

      <Product/>
      </div>
      </div>
    </>
  );
};

export default Dashboard;
