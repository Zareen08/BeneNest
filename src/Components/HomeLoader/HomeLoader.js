
export const homeLoader = async () => {

  const scholarshipsRes = await fetch('https://scholarship-server-tan.vercel.app/scholarships');
  
  const categoriesRes = await fetch('https://scholarship-server-tan.vercel.app/categories');

  const scholarshipsData = await scholarshipsRes.json();
  const categoriesData = await categoriesRes.json();


  return {
    scholarships: scholarshipsData,
    categories: categoriesData
  };
};
