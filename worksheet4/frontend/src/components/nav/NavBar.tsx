import React from "react";
import styles from "./Nav.module.scss";

// 接收子组件（导航项、下拉菜单等）
type Props = {
  children: React.ReactNode;
};

const NavBar = ({ children }: Props) => {
  return <nav className={styles.navbar}>{children}</nav>;
};

export default NavBar;