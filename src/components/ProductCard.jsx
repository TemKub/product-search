function ProductCard({ product }) {
    return (
        <div className="product-card">
            <img
                src={product.thumbnail}
                alt={product.title}
            />

            <h3>{product.title}</h3>

            <p className="price">Цена: ${product.price}</p>

            <p>{product.description}</p>
        </div>
    );
}

export default ProductCard;