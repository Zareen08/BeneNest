import React from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';

const fetchCategories = async () => {
  const res = await fetch('https://scholarship-server-tan.vercel.app/categories');
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
};

const Categories = () => {
  const { data: categories = [], isLoading, isError } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  if (isLoading) return <p className="text-center py-10">Loading categories...</p>;
  if (isError) return <p className="text-center text-red-500 py-10">Failed to load categories</p>;

  return (
    <section className="py-10 px-4 bg-base-200">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2 text-teal-700">Explore By Scholarship Category</h2>
        <p className="text-gray-600 mb-8">Browse scholarships by scholarship category</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
           <Link to={`/scholarships/${cat.name}`} key={cat._id} className="group">
           <div className="p-6 rounded-xl shadow-lg bg-base text-teal-700 transform transition hover:scale-105">
           <img src={cat.img} alt={cat.name} className="w-25 h-25 mx-auto mb-3" />
           <h3 className="text-xl font-semibold">{cat.name}</h3>
           <p className="text-sm opacity-90 mt-1">Explore {cat.name} scholarships</p>
           </div>
           </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
