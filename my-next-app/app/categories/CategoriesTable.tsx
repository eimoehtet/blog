"use client";
import { use, useEffect, useState } from "react";
// @ts-ignore
import { createCable } from "@/lib/cable";

interface Category {
  id: number;
  name: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function CategoriesTable() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let subscription: any;
    async function fetchCategories() {
      try {
        const res = await fetch(`${API_BASE_URL}/categories`);
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();
        setCategories(data);
      } catch (err: any) {
        setError(err.message);
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();

    // Subscribe to Action Cable for live updates
    const cable = createCable();
    subscription = cable.subscriptions.create(
      { channel: "NotificationsChannel" },
      {
        received(data: any) {
          if (data.category) {
            setCategories((prev) => {
              // Avoid duplicates if the category already exists
              if (prev.some((c) => c.id === data.category.id)) return prev;
              return [data.category, ...prev];
            });
          }
        },
      }
    );
    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, []);

  if (loading) return <p>Loading categories...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-4 ">
      <table className="border border-gray-300 min-w-5xl mx-auto">
        <thead>
          <tr>
            <th className=" border-b border-gray-300 px-4 py-2">ID</th>
            <th className=" border-b border-gray-300 px-4 py-2">Name</th>
            <th className=" border-b border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td className="border-b border-gray-300 px-4 py-2">
                {category.id}
              </td>
              <td className="border-b border-gray-300 px-4 py-2">
                {category.name}
              </td>
              <td className="border-b border-gray-300 px-4 py-2">
                <button className="bg-blue-500 text-white px-2 py-1 rounded mr-2">
                  Edit
                </button>
                <button className="bg-red-500 text-white px-2 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
