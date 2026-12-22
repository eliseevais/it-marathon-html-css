import type { ComponentProps } from 'react';
import { Price } from '../../components/Price';
import styles from './Prices.module.css';

export type TPricesItem = ComponentProps<typeof Price> & {
    id: number;
};

type TPrices = {
    title: string;
    pricesList: TPricesItem[];
};

export const Prices = ({ title, pricesList }: TPrices) => {
    return (
        <section className={styles.root}>
            <h2 className={styles.title}>{title}</h2>

            <ul className={styles.list}>
                {pricesList.map(({ id, ...price }) => (
                    <li key={id}>
                        <Price {...price} />
                    </li>
                ))}
            </ul>
        </section>
    );
};
