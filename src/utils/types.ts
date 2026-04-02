
export type ProductSource = 'api' | 'user'

export type TProductBase = {
title: string;
price: number;
description: string;
category: string;
image: string;
}

export type TProduct = TProductBase & {
    id: string;
    isFavorite: boolean;
    source: ProductSource
}
