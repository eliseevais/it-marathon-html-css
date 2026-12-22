import styles from './Review.module.css';

type TReview = {
    title: string;
    text: string;
};

export const Review = ({ title, text }: TReview) => {
    return (
        <div className={styles.root}>
            <div className={styles.image} />
            <div className={styles.content}>
                <p className={`${styles.description} p2`}>{text}</p>
                <p className={`${styles.author} p2`}>{title}</p>
            </div>
        </div>
    );
};
