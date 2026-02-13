import type { ReactNode } from 'react';
import styles from './SidebarNavItem.module.scss';

interface SidebarNavItemProps {
    title: string
    subtitle: string
    icon: ReactNode
}

export const SidebarNavItem = ({ title, subtitle, icon }: SidebarNavItemProps) => {
    return (
        <div className={styles['sidebar-nav-item']}>
            {icon}
            <div className={styles['sidebar-nav-item__texts']}>
                <div className={styles['sidebar-nav-item__title']}>{title}</div>
                <div className={styles['sidebar-nav-item__subtitle']}>{subtitle}</div>
            </div>
        </div>
    );
};

