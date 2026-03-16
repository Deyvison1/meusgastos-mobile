import { PageConfigDTO } from './page-config.dto';

export const DEFAULT_PAGE_CONFIG: PageConfigDTO<any> = {
  size: 10,
  page: 0,
} as const;
