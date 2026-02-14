"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./TopMenu.module.scss";

const TopMenu = () => {
  const pathname = usePathname();

  const getLinkClassName = (href: string, small = false) => {
    return `${styles.topMenuItem} ${pathname === href ? styles.active : ""} ${
      small ? styles.small : ""
    }`;
  };

  return (
    <div className={styles.topMenuContainer}>
      <Link href="/" className={getLinkClassName("/", true)}>
        ≡
      </Link>
      <Link href="/projects" className={getLinkClassName("/projects")}>
        Projects
      </Link>
    </div>
  );
};

export default TopMenu;
