"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  view_count: number;
  created_at: string;
}

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data, error } = await supabase
          .from("resources")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(20);

        if (error) throw error;
        setResources(data || []);
      } catch (err) {
        setError("Failed to load resources");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      guide: "bg-blue-100 text-blue-800",
      research: "bg-purple-100 text-purple-800",
      "pt-protocol": "bg-green-100 text-green-800",
      story: "bg-pink-100 text-pink-800",
      "expert-interview": "bg-orange-100 text-orange-800",
      tool: "bg-gray-100 text-gray-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  if (loading) return <div className="p-8 text-center">Loading resources...</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Resources Library</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      {resources.length === 0 ? (
        <div className="text-center py-12 text-gray-600">
          <p className="text-lg">No resources yet. Check back soon!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-2xl font-bold">{resource.title}</h2>
                <span className={`px-3 py-1 rounded text-sm font-semibold ${getCategoryColor(resource.category)}`}>
                  {resource.category}
                </span>
              </div>
              <p className="text-gray-700 mb-4">{resource.description}</p>
              <div className="text-sm text-gray-600">
                👁️ {resource.view_count} views
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
