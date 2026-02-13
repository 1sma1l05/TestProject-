import { Container } from '../../../../ui/container/Container';
import styles from './Content.module.scss';
import { MainContent } from './components/main-content/MainContent';
import { SidebarNav } from './components/sidebar-nav/SidebarNav';

export const Content = () => {
    return (
        <div className={styles['content']}>
            <Container className={styles['content__container']}>
                <SidebarNav />
                <MainContent />
            </Container>
        </div>
    );
};

