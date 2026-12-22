function SearchForm({ search, setSearch }) {
    return (
        <div className="search-form">
            <input
                type="text"
                placeholder="Поиск товара..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}

export default SearchForm;