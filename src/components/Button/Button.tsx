import styles from './Button.module.css';

type TButton = {
    title: string;
    type?: 'submit' | 'button';
};

export const Button = ({ title, type }: TButton) => {
    if (type) {
        return (
            <button type={type} className={styles.root}>
                {title}
            </button>
        );
    }

    return (
        <a href="#" className={styles.root}>
            {title}
        </a>
    );
};
