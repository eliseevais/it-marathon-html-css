import type { ComponentPropsWithoutRef } from 'react';
import styles from './Input.module.css';

type TInput = ComponentPropsWithoutRef<'input'>;

export const Input = (props: TInput) => {
    return <input {...props} className={styles.root} />;
};
