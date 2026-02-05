import React, { useEffect, useState } from 'react';

/**
 * UsersList
 * Simple component that fetches all saved users from backend
 * Endpoint: GET /api/users/all
 * Displays all fields returned by the API. Add to any page for debugging.
 */

interface UserItem {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  subject?: string | null;
  message?: string | null;
  createdAt?: string;
}

export default function UsersList() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('http://localhost:5001/api/users/all');
        const body = await res.json();
        if (!res.ok) throw new Error(body.message || 'Failed to fetch');
        setUsers(body.data || []);
      } catch (err: any) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div className="p-4">Loading users...</div>;
  if (error) return <div className="p-4 text-red-600">Error: {error}</div>;

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-3">Saved Enrollments</h3>
      {users.length === 0 ? (
        <p className="text-sm text-gray-600">No records found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th className="py-2">Full Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Phone</th>
                <th className="py-2">Course (subject)</th>
                <th className="py-2">Education (message)</th>
                <th className="py-2">Created</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="py-2">{u.fullName}</td>
                  <td className="py-2">{u.email}</td>
                  <td className="py-2">{u.phone}</td>
                  <td className="py-2">{u.subject || '-'}</td>
                  <td className="py-2">{u.message || '-'}</td>
                  <td className="py-2">{u.createdAt ? new Date(u.createdAt).toLocaleString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
