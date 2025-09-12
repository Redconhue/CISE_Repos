import "../styles/globals.scss"; // 全局Sass样式
import type { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react"; // 身份验证包装器（暂用）
import PopulatedNavBar from "../components/PopulatedNavBar"; // 导航栏组件

// App组件接收页面Props，包含session（身份验证会话）
function MyApp({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  return (
    <SessionProvider session={session}>
      <PopulatedNavBar /> {/* 全局导航栏，所有页面共享 */}
      <Component {...pageProps} /> {/* 当前路由对应的页面组件 */}
    </SessionProvider>
  );
}

export default MyApp;