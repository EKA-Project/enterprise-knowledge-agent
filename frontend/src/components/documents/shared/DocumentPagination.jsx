
import Pagination from '../../common/Table/Pagination.jsx';
import { PAGE_SIZES } from './documentFilters';

function DocumentPagination({
  total,
  current,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) {
  return (
    <Pagination
      page={current}
      pageSize={pageSize}
      total={total}
      onPageChange={onPageChange}
      itemLabel="documents"
      variant='rounded'
      showPageNumbers
      pageSizeOptions={PAGE_SIZES}
      onPageSizeChange={onPageSizeChange}
    />
  );
}

export default DocumentPagination;
