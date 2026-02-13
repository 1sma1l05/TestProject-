import { NavLink } from 'react-router-dom';
import { IconHeart, IconMessage, IconProfile } from '../../assets/icons';
import { Container } from '../../ui/container/Container';
import styles from './Header.module.scss';
import { NavWrapper } from '../../ui';

export const Header = () => {
    return (
        <div className={styles['header']}>
            <Container className={styles['header__container']}>
                <nav className={styles['header__nav']}>
                    <NavWrapper paths={['Доска объявлений', 'Сервис услуг']} />
                </nav>
                <div className={styles['header__right']}>
                    <IconHeart className={styles['header__icon-heart']} />
                    <IconMessage className={styles['header__icon-message']} />
                    <div className={styles['header__line']}></div>
                    <button className={styles['header__button']}>
                        разместить объявление
                    </button>
                    <IconProfile className={styles['header__icon-profile']} />
                </div>
            </Container>
        </div>
    );
};

