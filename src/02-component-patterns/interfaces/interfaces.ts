import React from 'react';

export interface ProductCardProps {
    product: Product;
    children?: React.ReactNode;
}

export interface Product {
    id: string;
    title: string;
    img?: string;
}

export interface ProductContextProps {
    counter: number;
    increaseBy: (value: number) => void;
    product: Product;
}

export interface ProductCardHOCProps {
    ({ product, children }: ProductCardProps): React.JSX.Element;
    Title: ({ title }: { title?: string }) => React.JSX.Element;
    Image: ({ img }: { img?: string | undefined }) => React.JSX.Element;
    Buttons: () => React.JSX.Element;
}