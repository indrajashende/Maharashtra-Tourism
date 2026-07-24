const Container = ({ children, className = "" }) => {
  return (
    <div className={`w-full max-w-[1280px] mx-auto px-[20px] ${className}`}>
      {children}
    </div>
  );
};

export default Container;