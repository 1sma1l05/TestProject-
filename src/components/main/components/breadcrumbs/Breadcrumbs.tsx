import { IconHome } from '../../../../assets/icons';
import { Container } from '../../../../ui/container/Container';
import styles from './Breadcrumbs.module.scss';

export const Breadcrumbs = () => {
    return (
        <div className={styles['breadcrumbs']}>
            <Container className={styles['breadcrumbs__container']}>
                <IconHome />
                <p>Главная</p>
                <p>/</p>
                <p>Настройки</p>
                <p>/</p>
                <p>Аналитика</p>
            </Container>
        </div>
    );
};

