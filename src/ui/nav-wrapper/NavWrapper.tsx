import { NavLink } from 'react-router-dom';
import styles from './NavWrapper.module.scss';

interface NavWrapperProps {
    paths: string[]
}

export const NavWrapper = ({ paths }: NavWrapperProps) => {
    return (
        <nav className={styles['nav-wrapper']}>
            <ul className={styles['nav-wrapper__items']}>
                {
                    paths.map(item => (
                        <NavLink
                            to={item}
                            className={({ isActive }) =>
                                `${styles['nav-wrapper__item']} ${isActive && styles['nav-wrapper__item--active']}`
                            }
                        >
                            {item}
                        </NavLink>
                    ))
                }
            </ul>
        </nav>
    );
};

