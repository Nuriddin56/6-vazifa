import React, { useEffect, useState } from "react";

export default function UsersCards() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchUsers() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error(`Network error: ${res.status}`);
        const data = await res.json();
        if (isMounted) setUsers(data);
      } catch (err) {
        if (isMounted) setError(err.message || "Unknown error");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchUsers();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6 flex items-center justify-between"></header>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-xl font-medium">Loading...</div>
          </div>
        ) : error ? (
          <div className="p-4 bg-red-50 border border-red-100 text-red-700 rounded">
            Error: {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((u) => (
              <article
                key={u.id}
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      {u.name}
                    </h2>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <style>{`
        /* If you are not using Tailwind, these tiny rules help keep layout reasonable */
        @media (max-width: 639px) {
          .sm\\:text-3xl { font-size: 1.5rem; }
          .sm\\:grid-cols-2 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        }
      `}</style>
    </div>
  );
}
