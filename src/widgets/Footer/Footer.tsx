import { useState } from 'react';
import { FaAt, FaPhoneAlt } from 'react-icons/fa';
import DiscordIcon from '../../assets/discord.svg?react';
import TelegramIcon from '../../assets/tg.svg?react';
import SmsIcon from '../../assets/sms.svg?react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Socials } from '../../components/Socials';
import { Textarea } from '../../components/Textarea';
import styles from './Footer.module.css';

const contacts = [
    { icon: FaAt, text: 'psdhtmlcss@mail.ru', href: 'mailto:psdhtmlcss@mail.ru' },
    { icon: FaPhoneAlt, text: '80 00 4568 55 55', href: 'tel:800045685555' },
];

const socialIcons = [
    { icon: DiscordIcon, alt: 'Discord', href: '#' },
    { icon: TelegramIcon, alt: 'Telegram', href: '#' },
    { icon: SmsIcon, alt: 'SMS', href: '#' },
];

export const Footer = () => {
    const [showNotice, setShowNotice] = useState(false);

    return (
        <footer className={styles.root}>
            <h2 className={styles.title}>Contacts</h2>
            <div className={styles.wrapper}>
                <form
                    className={styles.form}
                    onChange={() => setShowNotice(false)}
                    onSubmit={(event) => {
                        event.preventDefault();
                        setShowNotice(true);
                    }}
                >
                    <Input
                        name="name"
                        autoComplete="name"
                        aria-label="Your name"
                        placeholder="Your name:"
                        required
                    />
                    <Input
                        type="email"
                        name="email"
                        autoComplete="email"
                        aria-label="Your email"
                        placeholder="Your email:"
                        required
                    />
                    <Textarea
                        name="message"
                        aria-label="Your message"
                        placeholder="Your message:"
                        required
                    />
                    <Button type="submit" title="Send" />
                    {showNotice && (
                        <p role="status" className="p2">
                            Demo form. Your message was not sent.
                        </p>
                    )}
                </form>

                <div className={styles.content}>
                    <ul className={styles.list}>
                        {contacts.map(({ icon: Icon, text, href }) => (
                            <li key={text} className={styles.item}>
                                <Icon aria-hidden="true" />
                                {href ? <a href={href}>{text}</a> : text}
                            </li>
                        ))}
                    </ul>

                    <Socials icons={socialIcons} />
                </div>
            </div>
        </footer>
    );
};
