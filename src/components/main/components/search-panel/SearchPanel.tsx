import { IconCatalog, IconSearch } from '../../../../assets/icons';
import { Container } from '../../../../ui/container/Container';
import styles from './SearchPanel.module.scss';

export const SearchPanel = () => {
    return (
        <div className={styles['search-panel']}>
            <Container className={styles['search-panel__container']}>
                <div className={styles['search-panel__catalog']}>
                    <IconCatalog />
                    каталог
                </div>
                <div className={styles['search-panel__input']}>
                    <IconSearch />
                    <input type="text" placeholder='поиск...' />
                </div>
                <button className={styles['search-panel__button']}>искать</button>
            </Container>
        </div>
    );
};

