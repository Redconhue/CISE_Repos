import { FormEvent, useState } from "react";
import formStyles from "../../styles/Form.module.scss";

const NewArticle = () => {
  // 表单状态管理：使用useState定义各字段
  const [title, setTitle] = useState(""); // 文章标题
  const [authors, setAuthors] = useState<string[]>([""]); // 作者数组（默认一个空输入）
  const [source, setSource] = useState(""); // 来源（期刊/会议）
  const [pubYear, setPubYear] = useState<number>(0); // 出版年份
  const [doi, setDoi] = useState(""); // DOI链接
  const [summary, setSummary] = useState(""); // 文章摘要

  // 表单提交处理：阻止默认提交，打印JSON数据
  const submitNewArticle = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // 构建提交数据对象
    const articleData = {
      title,
      authors: authors.filter(author => author.trim() !== ""), // 过滤空作者
      source,
      publication_year: pubYear,
      doi,
      summary,
    };
    // 控制台打印JSON（后续可替换为fetch调用后端API）
    console.log("Submitted Article Data:", JSON.stringify(articleData, null, 2));
    // 重置表单
    setTitle("");
    setAuthors([""]);
    setSource("");
    setPubYear(0);
    setDoi("");
    setSummary("");
    // 提示提交成功
    alert("Article submitted successfully! Check console for details.");
  };

  // 动态添加作者：在数组末尾添加空字符串
  const addAuthor = () => {
    setAuthors([...authors, ""]);
  };

  // 动态删除作者：根据索引过滤掉对应作者
  const removeAuthor = (index: number) => {
    if (authors.length <= 1) return; // 至少保留一个作者输入框
    setAuthors(authors.filter((_, i) => i !== index));
  };

  // 动态修改作者：根据索引更新作者名称
  const changeAuthor = (index: number, value: string) => {
    setAuthors(
      authors.map((oldValue, i) => (i === index ? value : oldValue))
    );
  };

  return (
    <div className="container">
      <h1>New Article Submission</h1>
      {/* 表单：提交时调用submitNewArticle */}
      <form className={formStyles.form} onSubmit={submitNewArticle}>
        {/* 文章标题 */}
        <label htmlFor="title" className={formStyles.formLabel}>Article Title *</label>
        <input
          className={formStyles.formItem}
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required // 必填项
        />

        {/* 作者（动态添加/删除） */}
        <label className={formStyles.formLabel}>Authors *</label>
        {authors.map((author, index) => (
          <div key={`author-${index}`} className={formStyles.arrayItem}>
            <input
              type="text"
              name={`author-${index}`}
              value={author}
              onChange={(e) => changeAuthor(index, e.target.value)}
              className={formStyles.formItem}
              required
            />
            {/* 删除按钮：仅当作者数量>1时显示 */}
            {authors.length > 1 && (
              <button
                onClick={() => removeAuthor(index)}
                className={`${formStyles.buttonItem} ${formStyles.remove}`}
                type="button" // 注意：type="button"避免触发表单提交
              >
                -
              </button>
            )}
          </div>
        ))}
        {/* 添加作者按钮 */}
        <button
          onClick={addAuthor}
          className={`${formStyles.buttonItem} ${formStyles.add}`}
          type="button"
        >
          +
        </button>

        {/* 来源 */}
        <label htmlFor="source" className={formStyles.formLabel}>Source (Journal/Conference) *</label>
        <input
          className={formStyles.formItem}
          type="text"
          name="source"
          id="source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
        />

        {/* 出版年份 */}
        <label htmlFor="pubYear" className={formStyles.formLabel}>Publication Year *</label>
        <input
          className={formStyles.formItem}
          type="number"
          name="pubYear"
          id="pubYear"
          value={pubYear || ""} // 0时显示空字符串
          onChange={(e) => {
            const val = e.target.value;
            setPubYear(val ? parseInt(val) : 0); // 空值设为0
          }}
          required
          min="1900"
          max={new Date().getFullYear()} // 最大年份为当前年
        />

        {/* DOI */}
        <label htmlFor="doi" className={formStyles.formLabel}>DOI (Optional)</label>
        <input
          className={formStyles.formItem}
          type="text"
          name="doi"
          id="doi"
          value={doi}
          onChange={(e) => setDoi(e.target.value)}
          placeholder="e.g., https://doi.org/10.1145/2601248.2601267"
        />

        {/* 摘要 */}
        <label htmlFor="summary" className={formStyles.formLabel}>Article Summary *</label>
        <textarea
          className={formStyles.formTextArea}
          name="summary"
          id="summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          required
          placeholder="Brief summary of the article's findings..."
        />

        {/* 提交按钮 */}
        <button
          className={`${formStyles.buttonItem} ${formStyles.submit}`}
          type="submit"
        >
          Submit Article
        </button>
      </form>
    </div>
  );
};

export default NewArticle;