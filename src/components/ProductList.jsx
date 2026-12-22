import { useQuery } from "@tanstack/react-query";
import { getProducts, searchProducts } from "../api/products";
import ProductCard from "./ProductCard";

function ProductList({ search }) {
    const { data, isLoading, isFetching, isError, error } = useQuery({
        queryKey: ["products", search],
        queryFn: () => search === "" ? getProducts() : searchProducts(search),
        staleTime: 30000,
        gcTime: 60000,
        enabled: search.length === 0 || search.length >= 3
    });

    if (search.length > 0 && search.length < 3) {
        return <p>Введите минимум 3 символа</p>;
    }

    if (isLoading) {
        return <p>Загрузка товаров...</p>;
    }

    if (isError) {
        return <p>Ошибка: {error.message}</p>;
    }

    if (data?.length === 0) {
        return <p>Товары не найдены</p>;
    }

    return (
        <div>
            {isFetching && <p>Обновление товаров...</p>}

            <div className="product-list">
                {data?.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}

export default ProductList;