import { useState } from "react";

export default function usePagination(totalItems = 0, itemsPerPage = 10) {
  const [page, setPage] = useState(1);
  const maxPage = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const goNext = () => setPage((p) => Math.min(maxPage, p + 1));
  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const setPageSafe = (n) => setPage(Math.min(Math.max(1, n), maxPage));

  return { page, setPage: setPageSafe, maxPage, goNext, goPrev };
}