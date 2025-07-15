// ✅ loader for homepage
export const homeLoader = async () => {
  // fetch scholarships
  const scholarshipsRes = await fetch('http://localhost:4000/scholarships');
  // fetch categories
  const categoriesRes = await fetch('http://localhost:4000/categories');

  // parse JSON
  const scholarshipsData = await scholarshipsRes.json();
  const categoriesData = await categoriesRes.json();

  // return as props
  return {
    scholarships: scholarshipsData,
    categories: categoriesData
  };
};
