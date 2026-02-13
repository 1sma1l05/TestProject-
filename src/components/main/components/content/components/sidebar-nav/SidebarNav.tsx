import { IconAnalytics, IconHeart, IconLogout, IconMyPosts, IconMyProfile, IconSettings, IconSubscription, IconUserSettings } from '../../../../../../assets/icons';
import { SidebarNavItem } from '../../../../../../ui';
import styles from './SidebarNav.module.scss';

export const SidebarNav = () => {
    return (
        <div className={styles['sidebar-nav']}>
            <ul className={styles['sidebar-nav__items']}>
                <SidebarNavItem title='Сантана Лопез' subtitle='личный кабинет серсиса услуг' icon={<IconMyProfile />} />
                <SidebarNavItem title='Управление подпиской' subtitle='Нет подписки' icon={<IconSubscription />} />
            </ul>
            <ul className={styles['sidebar-nav__items']}>
                <SidebarNavItem title='Мои объявления' subtitle='активные и деактивированные' icon={<IconMyPosts />} />
                <SidebarNavItem title='Избранные' subtitle='доски объявлений и сервиса услуг' icon={<IconHeart />} />
                <SidebarNavItem title='Аналитика' subtitle='просмотры, переходы в профиль' icon={<IconAnalytics />} />
            </ul>
            <ul className={styles['sidebar-nav__items']}>
                <SidebarNavItem title='Настройки профиля' subtitle='фото профиля, имя, описание' icon={<IconUserSettings />} />
                <SidebarNavItem title='Настройки приложения' subtitle='тема, язык приложения' icon={<IconSettings />} />
            </ul>
            <button className={styles['sidebar-nav__button']}><IconLogout /> Выйти</button>
        </div>
    );
};

