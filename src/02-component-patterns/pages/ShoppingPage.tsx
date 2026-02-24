import { ProductButtons } from "../components/ProductButtons";
import { ProductCard, ProductImage, ProductTitle } from "../components/index";
import { products } from "../data/products";
import { useShoppingCart } from "../hooks/useShoppingCart";
import "../styles/custom-styles.css"

const product = products[0];

export const ShoppingPage = () => {

    // const { shoppingCart, onProductCountChange } = useShoppingCart();

    return (
        <div>
            <h1>Shopping Page</h1>
            <hr />
            <ProductCard
                key={product.id}
                product={product}
                className="bg-dark text-white"
                initialValues={{
                    count: 0,
                    maxCount: 10
                }}>
                {
                    ({ reset, count, isMaxCountReached, maxCount, increaseBy }) => (
                        <>
                            <ProductImage className="custom-image" />
                            <ProductTitle className="text-white text-bold" />
                            <ProductButtons className="custom-buttons" />

                            <button onClick={reset}>Reset</button>
                            <button onClick={() => increaseBy(-2)}> -2 </button>
                            {!isMaxCountReached
                                &&
                                <button onClick={() => increaseBy(+2)}> +2 </button>}
                            <span>{count} - {maxCount}</span>
                        </>
                    )
                }
            </ProductCard>
        </div>
    );
}