
const Navbar = ({ title,name,course, content }) => {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-md">
      <h1 className="text-xl font-bold">{title}</h1>
          <p>{name}</p>
          <p>{ course}</p>
          
      <p>{content}</p>
    </div>
  );
};

export default Navbar;
