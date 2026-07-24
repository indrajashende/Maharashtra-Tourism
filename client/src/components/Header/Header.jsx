import logo from "../../assets/images/Maharashtra Tourism Logo.png";
import { FiPhoneCall, FiSearch } from "react-icons/fi";

const Header = () => {
  return (
    /* Header Container */
    <header className="w-full bg-white border-b border-gray-200 py-3 md:py-0 md:h-[86px] flex items-center">
      {/* Container Wrapper - Matching Navbar Padding Exactly */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        
        {/* Left: Logo & Title */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-center sm:text-left">
          <img
            src={logo}
            alt="Maharashtra Tourism"
            className="w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] object-contain shrink-0"
          />

          <div className="flex flex-col">
            <h1 className="m-0 font-['Playfair_Display',serif] text-xl sm:text-2xl md:text-[26px] font-bold text-gray-800 leading-tight">
              Maharashtra Tourism
            </h1>
            <p className="mt-1 text-xs sm:text-[13px] text-gray-500 font-medium">
              Department of Tourism, Government of Maharashtra
            </p>
          </div>
        </div>

        {/* Center: Helpline (Visible only on large screens) */}
        <div className="hidden lg:flex items-center gap-3 ml-auto mr-8">
          <FiPhoneCall className="text-2xl md:text-[28px] text-orange-500 shrink-0" />

          <div>
            <h3 className="m-0 font-['Poppins',sans-serif] text-lg md:text-[22px] font-bold text-gray-800 leading-none">
              1800-123-1232
            </h3>
            <span className="mt-1 block text-xs text-gray-500">
              24x7 Tourist Helpline
            </span>
          </div>
        </div>

        {/* Right: Search Box */}
        <div className="w-full md:w-64 lg:w-72 h-11 flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white shrink-0 shadow-sm">
          <input
            type="text"
            placeholder="Search..."
            className="w-full h-full border-none outline-none px-4 text-sm font-['Poppins',sans-serif] placeholder-gray-400"
          />

          <button className="w-12 h-full border-none bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center text-lg transition-colors duration-300 shrink-0 cursor-pointer">
            <FiSearch />
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;