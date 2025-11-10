const Header = () => {
  return (
    <>
     <header className="d-flex justify-content-between mb-1 bg-light pl-3" style={{"boxShadow":"0 0 15px blue"}}>
        <span>
        <h3 className="text-primary fw-bold">💍 Swayamvar</h3>
        <p className="text-muted">Find your perfect life partner</p>
        </span>
        <span class="to-right p-2 bg-success h-50 m-3">Login</span>
      </header>
    </>
  );
};

export default Header;
