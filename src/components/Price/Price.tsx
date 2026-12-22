import { Button } from '../Button';
import styles from './Price.module.css';

type TPrice = {
    title: string;
    sum: string;
    titleBtn: string;
};

export const Price = ({ title, sum, titleBtn }: TPrice) => {
    return (
        <div className={styles.root}>
            <h3 className={styles.title}>{title}</h3>
            <div className={styles.sum}>{sum}</div>
            <ol className={`${styles.list} p2`}>
                <li>
                    Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet. Lorem ipsum dolor sit
                    amet
                </li>
                <li>Lorem ipsum dolor sit amet.</li>
                <li>Lorem ipsum dolor sit amet.</li>
                <li>Lorem ipsum dolor sit amet.</li>
                <li>Lorem ipsum dolor sit amet.</li>
            </ol>

            <Button title={titleBtn} />
        </div>
    );
};
