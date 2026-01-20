import { NavLink } from "react-router-dom";
import { Logo } from "../../assets/images/images";

const TopMenue: React.FC = () => {
  return (    
    <header className="bg-gray-900 text-white px-4 py-3 flex justify-between items-center">
      <button id="sidebarToggleBtn" className="lg:hidden text-2xl">
        <i className="bi bi-list"></i>
      </button>

      <div className="flex flex-1 max-w-md mx-4">
     
      </div>

      <div className="flex items-center space-x-4">
        <a href="../mail/index.html" className="relative">
          <i className="bi bi-envelope"></i>
          <span className="absolute top-0 right-0 w-2 h-2 bg-blue-400 rounded-full"></span>
        </a>
        <a href="#" className="relative">
          <i className="bi bi-bell"></i>
          <span className="absolute top-0 right-0 w-2 h-2 bg-blue-400 rounded-full"></span>
        </a>
        <div className="relative">
          <button className="flex items-center space-x-1">
            <i className="bi bi-person-circle"></i>
          </button>
       </div>
      </div>
    </header> 
     );
};

export default TopMenue;