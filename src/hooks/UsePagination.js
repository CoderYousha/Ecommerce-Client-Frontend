import { useState } from "react";

export function usePagination() {
    const [page, setPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    return {
        page, setPage, currentPage, setCurrentPage, totalPages, setTotalPages,
    };
}