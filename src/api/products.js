export async function getProducts() {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) {
        throw new Error("Не удалось загрузить товары");
    }

    const data = await response.json();

    return data.products;
}

export async function searchProducts(search) {
    const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`
    );

    if (!response.ok) {
        throw new Error("Не удалось найти товары");
    }

    const data = await response.json();

    return data.products;
}