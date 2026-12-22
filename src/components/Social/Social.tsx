import type { ComponentType, SVGProps } from 'react';
import styles from './Social.module.css';

type TSocial = {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    alt: string;
    href: string;
};

export const Social = ({ alt, icon: Icon, href }: TSocial) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.root}
            aria-label={alt}
        >
            <Icon aria-hidden="true" />
        </a>
    );
};
