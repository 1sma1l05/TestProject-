import { IconArrow, IconDownloadCircle } from '../../../../../../assets/icons';
import { NavWrapper } from '../../../../../../ui';
import styles from './MainContent.module.scss';
import image from '../../../../../../assets/images/Frame 211113011.png';

export const MainContent = () => {
    return (
        <div className={styles['main-content']}>
            <NavWrapper paths={['Доска объявлений', 'Сервис услуг']} />
            <div className={styles['main-content__down-nav']}>
                <NavWrapper paths={['Все объявления', 'Выбрать категории', 'Выбрать объявления']} />
                <NavWrapper paths={['За все время', 'Выбрать период']} />
            </div>
            <div className={styles['main-content-graphic']}>
                <div className={styles['main-content-graphic__header']}>
                    <p className={styles['main-content-graphic__title']}>
                        Количество просмотров упало на
                    </p>
                    <div className={styles['main-content-graphic__views']}>
                        Просмотры
                        <IconArrow className={styles['arrow']} />
                    </div>
                </div>
                <div className={styles['main-content-graphic__download']}>
                    <IconDownloadCircle />
                    <p>3000</p>
                    <p>/</p>
                    <p>-25%</p>
                </div>
                <img src={image} alt="image" className={styles['main-content-graphic__image']} />
            </div>
        </div>
    );
};

