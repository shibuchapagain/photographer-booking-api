import { InferType, number, object, string } from 'yup';

export const paginationSchema = object({
  limit: number().min(1, 'Limit should be at least 1').max(10, 'Maximum limit can not be greater than 10').optional(),
  page: number().min(1, 'Minimum page should be at least 1').optional(),
  includeDeactivated: string().optional(),
});

//
export type IPaginationSchemaType = InferType<typeof paginationSchema>;
