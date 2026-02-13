import styles from './Main.module.scss';
import { Breadcrumbs, Content, SearchPanel } from './components';

export const Main = () => {
    return (
        <div className={styles['main']}>
            <SearchPanel />
            <Breadcrumbs />
            <Content />
        </div>
    );
};

