import type { IconProps } from "./icon.types";

export const IconHeart = ({ className }: IconProps) => {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path opacity="0.3" d="M22 6C19.854 6 17.3443 8.43284 16 10C14.6557 8.43284 12.146 6 10 6C6.20133 6 4 8.96291 4 12.7339C4 16.9113 8 21.3333 16 26C24 21.3333 28 17 28 13C28 9.22903 25.7987 6 22 6Z" fill="#A3A3A3" />
            <path d="M16 26C8 21.3333 4 16.9113 4 12.7339C4 8.96291 6.20133 6 10 6C12.146 6 14.6557 8.43284 16 10V26Z" fill="#A3A3A3" />
        </svg>
    );
};

