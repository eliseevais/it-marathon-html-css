import styles from './About.module.css';

export type TAbout = {
    title: string;
    description: string;
};

export const About = ({ title, description }: TAbout) => {
    return (
        <section className={styles.root}>
            <div className={styles.wrapper}>
                <div className={styles.content}>
                    <h2 className={styles.title}>{title}</h2>

                    <p className={`${styles.description} p1`}>{description}</p>
                </div>

                <div className={styles.image}></div>
            </div>
        </section>
    );
};
