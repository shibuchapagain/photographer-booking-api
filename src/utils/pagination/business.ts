import { IPaginationFilter, IPaginationBusiness } from './type';

/**
 * Pagination Business
 */
export default class PaginationBusiness implements IPaginationBusiness {
  buildFilter(filters: IPaginationFilter) {
    const filterCondition = {};

    const page = filters.page ? Number(filters.page) : 1;
    const limit = filters.limit ? Number(filters.limit) : 10;
    const skip = (page - 1) * limit;

    //
    return { filterCondition, limit, page, skip };
  }
}
