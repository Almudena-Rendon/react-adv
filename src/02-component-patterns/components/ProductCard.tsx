import React from "react";
import styles from "../styles/styles.module.css"
import { useProduct } from "../hooks/useProduct"
import { createContext } from "react";
import { ProductContextProps, Product, onChangeArgs, InitialValues } from "../interfaces/interfaces";

export const ProductContext = createContext({} as ProductContextProps)
const { Provider } = ProductContext;

export interface ProductCardProps {
    product: Product;
    children: () => React.JSX.Element;
    className?: string;
    style?: React.CSSProperties;
    onChange?: ( args: onChangeArgs ) => void;
    value?: number;
    initialValues?: InitialValues
}

export const ProductCard = ({ product, children, className, style, onChange, value, initialValues }: ProductCardProps) => {

    const { increaseBy, counter } = useProduct({ onChange, product, value, initialValues });

    return (
        <Provider value={{
            counter,
            increaseBy,
            product
        }}>
            <div 
                className={ `${ styles.productCard } ${ className }` }
                style={ style }
            >
                { children() }
            </div>
        </Provider>

    )
}