export const formatDate = (
  value: string,
): string => {
  return new Date(value).toLocaleDateString();
};