import { Container } from '../../ui/container/Container';
import styles from './Footer.module.scss';

export const Footer = () => {
    return (
        <div className={styles['footer']}>
            <Container className={styles['footer__container']}>
                <div className={styles['footer__up-block']}>
                    <div className={styles['footer__texts']}>
                        <p>Подпишитесь на рассылку</p>
                        <p>Будьте в курсе лучших предложений</p>
                    </div>
                    <div className={styles['footer__signature']}>
                        <input type="text" placeholder='Электронная почта' />
                        <button>Подписаться</button>
                    </div>
                </div>
                <div className={styles['footer__down-block']}>
                    <p className={styles['footer__copyright']}>© 2025 Все права защищены</p>
                    <nav className={styles['footer__nav']}>
                        <ul className={styles['footer__nav-items']}>
                            <li>Privacy Policy</li>
                            <li>Terms of Use</li>
                            <li>Sales and Refunds</li>
                            <li>Legal</li>
                            <li>Site Map</li>
                        </ul>
                    </nav>
                </div>
            </Container>
        </div>
    );
};

