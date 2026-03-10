export const buildCategoryPath = (
  categories: Category[],
  categoryName: string,
  parentPath: string[] = [],
): string | null => {
  for (const category of categories) {
    const currentPath = [...parentPath, category.name];

    if (category.name === categoryName) {
      return `/${currentPath.join('/')}`;
    }

    const subPath = buildCategoryPath(
      category.subcategories,
      categoryName,
      currentPath,
    );

    if (subPath !== null) {
      return subPath;
    }
  }

  return null;
};
