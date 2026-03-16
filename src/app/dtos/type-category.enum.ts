export enum TypeCategory {
  CREDIT = 'CREDIT',
  DEBT = 'DEBT',
}

export const TypeCategoryLabel: Record<TypeCategory, string> = {
  [TypeCategory.CREDIT]: 'Crédito',
  [TypeCategory.DEBT]: 'Débito',
};
