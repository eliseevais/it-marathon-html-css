import type { ComponentProps } from 'react';
import { Social } from '../Social';
import styles from './Socials.module.css';

type TSocials = {
    icons: ComponentProps<typeof Social>[];
};

export const Socials = ({ icons }: TSocials) => {
    return (
        <div className={styles.root}>
            {icons.map(({ icon, alt, href }) => (
                <Social key={alt} icon={icon} alt={alt} href={href} />
            ))}
        </div>
    );
};
