import styles from './Feature.module.css';

type TFeature = {
    text: string;
};

export const Feature = ({ text }: TFeature) => {
    return <div className={`${styles.root} p1`}>{text}</div>;
};
