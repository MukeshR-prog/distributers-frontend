"use client";

import React, { useState, useMemo, memo } from "react";
import TableSearch from "./TableSearch";
import TablePagination from "./TablePagination";
import TableEmptyState from "./TableEmptyState";

const DataTable = ({
  columns,
  data = [],
  loading = false,
  emptyMessage = "No records found",
  searchPlaceholder = "Search...",
  searchFields = [],
  defaultSortKey = "",
  defaultSortOrder = "asc",
  actions = null,
  showSearch = true,
  onRowClick = null,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortKey, setSortKey] = useState(defaultSortKey);
  const [sortOrder, setSortOrder] = useState(defaultSortOrder);

  // 1. Client-side Search Filtering
  const filteredData = useMemo(() => {
    if (!searchTerm) return data;
    const lowerSearch = searchTerm.toLowerCase();

    return data.filter((row) => {
      const fields = searchFields.length > 0 ? searchFields : Object.keys(row);
      return fields.some((field) => {
        let value = row[field];
        if (field.includes(".")) {
          value = field.split(".").reduce((acc, part) => acc && acc[part], row);
        }
        if (value === null || value === undefined) return false;
        return String(value).toLowerCase().includes(lowerSearch);
      });
    });
  }, [data, searchTerm, searchFields]);

  // 2. Client-side Sorting
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;

    return [...filteredData].sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      if (sortKey.includes(".")) {
        valA = sortKey.split(".").reduce((acc, part) => acc && acc[part], a);
        valB = sortKey.split(".").reduce((acc, part) => acc && acc[part], b);
      }

      if (valA === undefined || valA === null) valA = "";
      if (valB === undefined || valB === null) valB = "";

      const isDateA = valA instanceof Date || (!isNaN(Date.parse(valA)) && isNaN(valA));
      const isDateB = valB instanceof Date || (!isNaN(Date.parse(valB)) && isNaN(valB));

      if (isDateA && isDateB) {
        const dateA = new Date(valA);
        const dateB = new Date(valB);
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      }

      if (typeof valA === "string" && typeof valB === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }

      return sortOrder === "asc"
        ? (valA > valB ? 1 : -1)
        : (valA < valB ? 1 : -1);
    });
  }, [filteredData, sortKey, sortOrder]);

  // 3. Client-side Pagination
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const handleSort = (key, sortable) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      {/* Search and Action Bar */}
      {(showSearch || actions) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {showSearch ? (
            <TableSearch value={searchTerm} onSearch={handleSearch} placeholder={searchPlaceholder} />
          ) : (
            <div />
          )}
          {actions && <div className="flex items-center gap-2 self-start sm:self-auto">{actions}</div>}
        </div>
      )}

      {/* Main Table Wrapper */}
      <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm">
        <div className="overflow-x-auto max-h-[600px] relative">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 border-collapse">
            <thead className="bg-gray-50/50 dark:bg-gray-800/30 sticky top-0 z-10 backdrop-blur-sm bg-gray-50/90 dark:bg-gray-800/90">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key, col.sortable)}
                    className={`px-6 py-3.5 text-left text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ${
                      col.sortable ? "cursor-pointer select-none hover:text-gray-900 dark:hover:text-white transition-colors" : ""
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span>{col.header}</span>
                      {col.sortable && sortKey === col.key && (
                        <span>
                          {sortOrder === "asc" ? (
                            <svg className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
                            </svg>
                          ) : (
                            <svg className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                            </svg>
                          )}
                        </span>
                      )}
                      {col.sortable && sortKey !== col.key && (
                        <span className="text-gray-350 dark:text-gray-600 opacity-60">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                          </svg>
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800/50">
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className="px-6 py-16 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 font-semibold">Loading data...</p>
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                paginatedData.map((row, rowIndex) => (
                  <tr
                    key={row._id || rowIndex}
                    onClick={() => onRowClick && onRowClick(row)}
                    className={`odd:bg-white dark:odd:bg-gray-900 even:bg-gray-50/10 dark:even:bg-gray-800/5 transition-colors ${
                      onRowClick ? "cursor-pointer hover:bg-gray-150/40 dark:hover:bg-gray-800/30" : "hover:bg-gray-50/40 dark:hover:bg-gray-800/20"
                    }`}
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                        {col.render ? col.render(row) : (col.key.split('.').reduce((acc, part) => acc && acc[part], row) || "")}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="p-0">
                    <TableEmptyState
                      icon={
                        <svg className="mx-auto h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      }
                      title="No entries found"
                      description={emptyMessage}
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Controls Footer */}
      {!loading && sortedData.length > 0 && (
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          totalRecords={sortedData.length}
        />
      )}
    </div>
  );
};

export default memo(DataTable);
