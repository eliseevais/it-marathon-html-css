import DiscordIcon from '../../assets/discord.svg?react';
import TelegramIcon from '../../assets/tg.svg?react';
import SmsIcon from '../../assets/sms.svg?react';
import styles from './Uikit.module.css';
import { Feature } from '../Feature';
import { Screenshot } from '../Screenshot';
import { Review } from '../Review';
import { Price } from '../Price';
import { Input } from '../Input';
import { Textarea } from '../Textarea';
import { Social } from '../Social';
import { Socials } from '../Socials';

const socialIcons = [
    { icon: DiscordIcon, alt: 'Discord', href: '#' },
    { icon: TelegramIcon, alt: 'Telegram', href: '#' },
    { icon: SmsIcon, alt: 'SMS', href: '#' },
];

export const Uikit = () => {
    return (
        <div className={styles.root}>
            <div className={styles.title}>Заголовки</div>
            <h1>h1 Самый важный заголовок</h1>
            <h2>h2 Средний заголовок</h2>
            <h3>h3 Маленький заголовок</h3>

            <div className={styles.title}>Текст</div>
            <p className="p1">
                p1 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi, voluptatem.
            </p>
            <p className="p2">
                p2 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi, odit.
            </p>
            <p className="lead">
                Lead Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi, odit.
            </p>

            <div className={styles.divider} />
            <div className={styles.title}>Особенности</div>
            <Feature text="Lead Lorem ipsum dolor sit amet" />

            <div className={styles.divider} />
            <div className={styles.title}>Скриншот</div>
            <Screenshot
                title="Lorem ipsum"
                description="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
            />

            <div className={styles.divider} />
            <div className={styles.title}>Отзыв</div>
            <Review
                text="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
                title="Author"
            />

            <div className={styles.divider} />
            <div className={styles.title}>Цена</div>
            <Price title="Lorem" sum="100" titleBtn="Lorem" />

            <div className={styles.divider} />
            <div className={styles.title}>Input</div>
            <Input placeholder="Lorem ipsum" />

            <div className={styles.divider} />
            <div className={styles.title}>Textarea</div>
            <Textarea placeholder="Lead Lorem ipsum dolor sit" />

            <div className={styles.divider} />
            <div className={styles.title}>Social</div>
            <Social icon={DiscordIcon} alt="Discord" href="#" />

            <div className={styles.divider} />
            <div className={styles.title}>Socials</div>
            <Socials icons={socialIcons} />
        </div>
    );
};
