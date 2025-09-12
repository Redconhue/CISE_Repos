import { IoMdArrowDropdown } from "react-icons/io"; // 下拉箭头图标
import NavBar from "./nav/NavBar";
import NavDropdown from "./nav/NavDropdown";
import NavItem from "./nav/NavItem";

const PopulatedNavBar = () => {
  return (
    <NavBar>
      {/* SPEED标题（不可点击） */}
      <NavItem>SPEED</NavItem>
      {/* 首页链接（点击跳转/） */}
      <NavItem route="/" end>
        Home
      </NavItem>
      {/* 文章下拉菜单（包含查看与提交） */}
      <NavItem dropdown route="/articles">
        Articles <IoMdArrowDropdown size={18} /> {/* 下拉箭头图标 */}
        <NavDropdown>
          <NavItem route="/articles">View articles</NavItem> {/* 文章列表页 */}
          <NavItem route="/articles/new">Submit new</NavItem> {/* 文章提交页 */}
        </NavDropdown>
      </NavItem>
    </NavBar>
  );
};

export default PopulatedNavBar;