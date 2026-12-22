import type { ComponentPropsWithoutRef } from 'react';
import styles from './Textarea.module.css';

type TTextarea = ComponentPropsWithoutRef<'textarea'>;

export const Textarea = (props: TTextarea) => {
    return <textarea {...props} className={styles.root} />;
};
