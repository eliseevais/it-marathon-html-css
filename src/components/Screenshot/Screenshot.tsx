import styles from './Screenshot.module.css';

type TScreenshot = {
    title: string;
    description: string;
};

export const Screenshot = ({ title, description }: TScreenshot) => {
    return (
        <div className={styles.root}>
            <div className={styles.image} />

            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={`${styles.description} p1`}>{description}</p>
            </div>
        </div>
    );
};
