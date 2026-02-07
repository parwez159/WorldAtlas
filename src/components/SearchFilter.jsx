const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {
  const handleInputChange = (event) => {
    event.preventDefault();
    setSearch(event.target.value);
  };

  const handleSelectChange = (event) => {
    event.preventDefault();
    setFilter(event.target.value);
  };

  const sortCountries = (value) => {
    const sortCountry = [...countries].sort((a, b) => {
      return value === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });
    setCountries(sortCountry);
  };

  return (
    <section className="section-searchFilter container">
      <div className="search-input-wrapper">
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search Country..."
          value={search}
          onChange={handleInputChange}
        />
      </div>

      <div className="sort-buttons">
        <button className="btn btn-sort" onClick={() => sortCountries("asc")}>
          Ascending
        </button>
      </div>

      <div className="sort-buttons">
        <button className="btn btn-sort" onClick={() => sortCountries("des")}>
          Descending
        </button>
      </div>

      <div className="filter-select-wrapper">
        <select
          className="select-section form-control"
          value={filter}
          onChange={handleSelectChange}
        >
          <option value="all">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </section>
  );
};

export default SearchFilter;
