"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface Profile {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  bio: string;
  injury_side: string;
  recovery_stage: string;
  interests: string[];
}

export default function DirectoryPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .limit(20);

        if (error) throw error;
        setProfiles(data || []);
      } catch (err) {
        setError("Failed to load profiles");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading members...</div>;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Community Directory</h1>

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      {profiles.length === 0 ? (
        <div className="text-center py-12 text-gray-600">
          <p className="text-lg">No members yet. Be the first to join!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-bold mb-2">
                {profile.first_name} {profile.last_name}
              </h2>
              <p className="text-sm text-gray-600 mb-3">@{profile.username}</p>
              <p className="text-gray-700 mb-4">{profile.bio}</p>

              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Injury Side:</span>{" "}
                  {profile.injury_side}
                </p>
                <p>
                  <span className="font-semibold">Recovery Stage:</span>{" "}
                  {profile.recovery_stage}
                </p>
              </div>

              {profile.interests && profile.interests.length > 0 && (
                <div className="mt-4">
                  <p className="font-semibold text-sm mb-2">Interests:</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.map((interest) => (
                      <span
                        key={interest}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                Request Connection
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
