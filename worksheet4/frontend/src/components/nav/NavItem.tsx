import { useRouter } from "next/router";
import React from "react";
import styles from "./Nav.module.scss";

type Props = {
  route?: string; // 跳转路由（可选）
  children: React.ReactNode; // 导航项文字/图标
  end?: boolean; // 是否右对齐
  dropdown?: boolean; // 是否为下拉项
  onClick?: () => void; // 点击事件（可选，替代路由跳转）
};

const NavItem = ({ children, route, end, dropdown, onClick }: Props) => {
  const router = useRouter(); // Next.js路由导航

  // 跳转逻辑：有route则跳转，有onClick则执行事件
  const handleClick: React.MouseEventHandler<HTMLDivElement> = (event) => {
    event.stopPropagation(); // 阻止事件冒泡
    if (route) router.push(route);
    if (onClick) onClick();
  };

  // 组装样式：根据props添加对应类名
  const className = `${
    route || onClick ? styles.clickable : styles.navitem
  } ${end ? styles.end : ""} ${dropdown ? styles.dropdown : ""}`;

  return (
    <div className={className} onClick={handleClick}>
      {children}
    </div>
  );
};

export default NavItem;