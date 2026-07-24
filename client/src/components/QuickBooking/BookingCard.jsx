function BookingCard({ image, title, description }) {
  return (
    <div className="w-full min-h-[100px] xl:min-h-[115px] p-3.5 xl:p-4 bg-white border border-[#f0dfd0] rounded-2xl flex items-center gap-3 xl:gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#f97316] hover:shadow-xl cursor-pointer">
      
      {/* Icon Image Wrapper */}
      <div className="w-14 h-14 xl:w-16 xl:h-16 flex items-center justify-center shrink-0">
        <img
          src={image}
          alt={title}
          className="w-12 h-12 xl:w-14 xl:h-14 object-contain"
        />
      </div>

      {/* Card Content */}
      <div className="min-w-0 font-['Poppins',sans-serif]">
        <h3 className="m-0 mb-1 text-sm xl:text-[15px] font-bold text-gray-800 leading-snug">
          {title}
        </h3>
        <p className="m-0 text-xs text-gray-500 leading-relaxed font-normal line-clamp-2">
          {description}
        </p>
      </div>

    </div>
  );
}

export default BookingCard;