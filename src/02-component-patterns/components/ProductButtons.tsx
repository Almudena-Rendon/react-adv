import { useContext } from "react";
import { ProductContext } from "./ProductCard";
import styles from "../styles/styles.module.css"

export interface ProductButtonsProps {
    className?: string;
    style?: React.CSSProperties;
}

export const ProductButtons = ({ className, style }: ProductButtonsProps) => {

    //TODO: maxCount
    const { increaseBy, counter } = useContext(ProductContext);

    //TODO: isMaxCountReached = useCCallback,  [ counter, maxCount ] )
    //True si el counter es igual al maxCount, false en caso contrario

    return (
        <div 
            className={`${styles.buttonsContainer} ${className}`}
            style={style}
        >
            <button onClick={() => increaseBy(-1)} className={styles.buttonMinus}>-</button>
            <div className={styles.countLabel}>{counter}</div>
            <button onClick={() => increaseBy(+1)} className={ `${styles.disabledButton}` }>+</button>
        </div>
    )
}