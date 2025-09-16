export type IPaginationFilter = {
  limit?: number;
  page?: number;
  includeDeactivated?: string;
};

export interface IPaginationBusiness {
  buildFilter(filters: IPaginationFilter): { filterCondition: object; limit: number; page: number; skip: number };
}
