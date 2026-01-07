const SearchModal = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle search logic here
  };

  return (
    <div className="ul-search-form-wrapper flex-grow-1 flex-shrink-0">
      <button className="ul-search-closer">
        <i className="flaticon-close"></i>
      </button>

      <form action="#" className="ul-search-form" onSubmit={handleSubmit}>
        <div className="ul-search-form-right">
          <input
            type="search"
            name="search"
            id="ul-search"
            placeholder="Search Here"
          />
          <button type="submit">
            <span className="icon">
              <i className="flaticon-search"></i>
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchModal;

