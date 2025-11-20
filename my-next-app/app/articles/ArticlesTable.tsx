"use client";
import React, { useEffect, useState } from "react";
// @ts-ignore
import { createCable } from "@/lib/cable";

interface Article {
  id: number;
  title: string;
  content: string;
  // Add other fields as needed
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function ArticlesTable() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let subscription: any;
    async function fetchArticles() {
      try {
        const res = await fetch(`${API_BASE_URL}/articles`);
        if (!res.ok) throw new Error("Failed to fetch articles");
        const data = await res.json();
        setArticles(data);
      } catch (err: any) {
        setError(err.message);
        console.error("Error fetching articles:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();

    // Subscribe to Action Cable for live updates
    const cable = createCable();
    subscription = cable.subscriptions.create(
      { channel: "NotificationsChannel" },
      {
        received(data: any) {
          if (data.article) {
            setArticles((prev) => {
              // Avoid duplicates if the article already exists
              if (prev.some((a) => a.id === data.article.id)) return prev;
              return [data.article, ...prev];
            });
          }
        },
      }
    );

    return () => {
      if (subscription) cable.subscriptions.remove(subscription);
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-4 ">
      <table className="border border-gray-300 min-w-5xl mx-auto">
        <thead>
          <tr>
            <th className=" border-b border-gray-300 px-4 py-2">ID</th>
            <th className=" border-b border-gray-300 px-4 py-2">Title</th>
            <th className=" border-b border-gray-300 px-4 py-2">Content</th>
            <th className=" border-b border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article.id}>
              <td className="border-b border-gray-300 px-4 py-2">{article.id}</td>
              <td className="border-b border-gray-300 px-4 py-2">{article.title}</td>
              <td className="border-b border-gray-300 px-4 py-2">{article.content}</td>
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
