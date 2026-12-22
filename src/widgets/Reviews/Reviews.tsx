import styles from './Reviews.module.css';
import { Review } from '../../components/Review';

export type TReviewsItem = {
    id: number;
    title: string;
    text: string;
};
export type TReviews = {
    title: string;
    reviewsList: TReviewsItem[];
};

export const Reviews = ({ title, reviewsList }: TReviews) => {
    return (
        <section className={styles.root}>
            <h2 className={styles.title}>{title}</h2>

            <ul className={styles.list}>
                {reviewsList.map((review) => (
                    <li key={review.id}>
                        <Review title={review.title} text={review.text} />
                    </li>
                ))}
            </ul>
        </section>
    );
};
