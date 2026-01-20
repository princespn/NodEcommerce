import { NavLink } from "react-router-dom";
import { Logo } from "../../assets/images/images";

const Leftbar: React.FC = () => {
  return (
    <aside className="w-64 h-screen bg-whiteColor border-r border-gray-200 fixed left-0 top-0">
      
     <nav id="mainSidebar" className="h-full w-64 bg-gray-800 text-white flex flex-col p-4">
  
    <div className="flex items-center justify-between mb-4 w-full">
    <div className="shrink-0 w-40 cursor-pointer">
        <img className="w-full h-full" src={Logo} alt="Logo" />
      </div>
      <button id="sidebarUntoggleBtn" className="hidden text-xl">
        &times;
      </button>
    </div>

    <hr className="border-gray-600 mb-4" />


    <ul className="space-y-2 flex-1">
      <p className="text-gray-400 text-sm uppercase">Dashboard</p>
     

      <p className="text-gray-400 text-sm uppercase mt-4">Products</p>
      <li>

      <NavLink
          to="/products"
          className={({ isActive }) =>
            `block px-4 py-2 rounded ${
              isActive
                ? "bg-blueColor text-whiteColor"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <i className="bi bi-table"></i> <span>Products</span>
        </NavLink>

      </li>
      <li>
        <a href="../sales/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-bank"></i>
          <span>Sales</span>
        </a>
      </li>
      <li>
        <a href="../expenses/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-receipt"></i>
          <span>Expense</span>
        </a>
      </li>

      <p className="text-gray-400 text-sm uppercase mt-4">Accounts</p>
      <li>
        <a href="../accounts/login/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-box-arrow-right"></i>
          <span>Sign In</span>
        </a>
      </li>
      <li>
        <a href="../profile/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-person-circle"></i>
          <span>My Profile</span>
        </a>
      </li>
      <li>
        <a href="../accounts/registration/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-at"></i>
          <span>Registration</span>
        </a>
      </li>

      <p className="text-gray-400 text-sm uppercase mt-4">Theme</p>
      <li>
        <a href="../components/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-file-font"></i>
          <span>Components</span>
        </a>
      </li>

      <p className="text-gray-400 text-sm uppercase mt-4">Others</p>
      <li>
        <a href="../404/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-4-circle-fill"></i>
          <span>404</span>
        </a>
      </li>
      <li>
        <a href="../blank-page/index.html" className="flex items-center space-x-2 hover:text-white">
          <i className="bi bi-file-earmark-fill"></i>
          <span>Blank Page</span>
        </a>
      </li>
    </ul>
  </nav>

    </aside>
  );
};

export default Leftbar;
