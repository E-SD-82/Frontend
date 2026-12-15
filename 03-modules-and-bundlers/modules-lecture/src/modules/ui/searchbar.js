function createSearchBar(placeholder) {
  const searchBar = document.createElement('input');
  searchBar.type = 'text';
  searchBar.placeholder = placeholder;
  return searchBar;
}

export { createSearchBar };