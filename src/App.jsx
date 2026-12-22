import { useState } from "react";
import SearchForm from "./components/SearchForm";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
    const [show, setShow] = useState(true);
    const [search, setSearch] = useState("");

    return (
        <div className="container">
            <h1>Product Search</h1>

            <SearchForm search={search} setSearch={setSearch} />

            <button onClick={() => setShow(!show)}>
                {show ? "Скрыть каталог" : "Показать каталог"}
            </button>

            {show && <ProductList search={search} />}
        </div>
    );
}

export default App;