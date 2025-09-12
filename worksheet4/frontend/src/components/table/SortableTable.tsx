import React from "react";
import "../../styles/Table.module.scss"; // 表格样式（需创建）

// 表格属性：表头（key对应数据字段，label为显示文本）与数据
interface SortableTableProps {
  headers: { key: string; label: string }[];
  data: any[];
}

const SortableTable: React.FC<SortableTableProps> = ({ headers, data }) => {
  return (
    <table className="sortable-table">
      {/* 表头 */}
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header.key} className="table-header">
              {header.label}
            </th>
          ))}
        </tr>
      </thead>
      {/* 表格内容 */}
      <tbody>
        {data.map((row, index) => (
          <tr key={index} className="table-row">
            {headers.map((header) => (
              <td key={header.key} className="table-cell">
                {/* 处理DOI链接：如果是DOI，显示为超链接 */}
                {header.key === "doi" && row[header.key] ? (
                  <a
                    href={row[header.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="doi-link"
                  >
                    {row[header.key]}
                  </a>
                ) : (
                  row[header.key] || "-" // 空值显示“-”
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;