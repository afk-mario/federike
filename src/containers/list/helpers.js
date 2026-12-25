function compareIds(a, b) {
  if (a.length !== b.length) return a.length - b.length;
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export function getSortedLists(lists, sort) {
  switch (sort) {
    case "title-asc":
      return [...lists].sort((a, b) => a.title.localeCompare(b.title));
    case "title-dsc":
      return [...lists].sort((a, b) => b.title.localeCompare(a.title));
    case "age-dsc":
      return [...lists].sort((a, b) => compareIds(b.id, a.id));
    case "age-asc":
      return [...lists].sort((a, b) => compareIds(a.id, b.id));
    default:
      console.warn("sorting not supported", sort);
      return lists;
  }
}
