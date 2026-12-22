import styles from './Features.module.css';
import { Feature } from '../../components/Feature';

export type TFeaturesItem = {
    id: number;
    text: string;
};
export type TFeatures = {
    title: string;
    featuresList: TFeaturesItem[];
};

export const Features = ({ title, featuresList }: TFeatures) => {
    return (
        <section className={styles.root}>
            <h2 className={styles.title}>{title}</h2>

            <ul className={styles.list}>
                {featuresList.map((feature) => (
                    <li key={feature.id}>
                        <Feature text={feature.text} />
                    </li>
                ))}
            </ul>
        </section>
    );
};
