import styles from './Screenshots.module.css';
import { Screenshot } from '../../components/Screenshot';

export type TScreenshotsItem = {
    id: number;
    title: string;
    description: string;
};
export type TFeatures = {
    title: string;
    screenshotsList: TScreenshotsItem[];
};

export const Screenshots = ({ title, screenshotsList }: TFeatures) => {
    return (
        <section className={styles.root}>
            <h2 className={styles.title}>{title}</h2>

            <ul className={styles.list}>
                {screenshotsList.map((screenshot) => (
                    <li key={screenshot.id}>
                        <Screenshot title={screenshot.title} description={screenshot.description} />
                    </li>
                ))}
            </ul>
        </section>
    );
};
