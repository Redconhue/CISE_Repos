import { GetStaticProps, NextPage } from "next";
import SortableTable from "../../components/table/SortableTable";
import data from "../../utils/dummydata";

// 文章数据类型定义（TypeScript接口）
interface ArticlesInterface {
  id: string;
  title: string;
  authors: string;
  source: string;
  pubyear: string;
  doi: string;
  claim: string;
  evidence: string;
}

// 页面Props类型：接收articles数组
type ArticlesProps = {
  articles: ArticlesInterface[];
};

// 文章列表页面组件
const Articles: NextPage<ArticlesProps> = ({ articles }) => {
  // 定义表头：key对应数据字段，label为表格列名
  const headers: { key: keyof ArticlesInterface; label: string }[] = [
    { key: "title", label: "Title" },
    { key: "authors", label: "Authors" },
    { key: "source", label: "Source" },
    { key: "pubyear", label: "Publication Year" },
    { key: "doi", label: "DOI" },
    { key: "claim", label: "Claim" },
    { key: "evidence", label: "Evidence" },
  ];

  return (
    <div className="container">
      <h1>Articles Index Page</h1>
      <p>Page containing a table of articles:</p>
      {/* 渲染排序表格 */}
      <SortableTable headers={headers} data={articles} />
    </div>
  );
};

// 静态生成数据：构建时获取数据，生成静态页面（SSG）
export const getStaticProps: GetStaticProps<ArticlesProps> = async () => {
  // 统一数据中的ID字段（部分数据用_id，转为id）
  const articles = data.map((article) => ({
    id: article.id ?? article._id, // 优先用id，无则用_id
    title: article.title,
    authors: article.authors,
    source: article.source,
    pubyear: article.pubyear,
    doi: article.doi,
    claim: article.claim,
    evidence: article.evidence,
  }));

  return {
    props: { articles }, // 传递给页面组件的Props
    revalidate: 60 * 60, // 每小时重新生成页面（增量静态再生）
  };
};

export default Articles;