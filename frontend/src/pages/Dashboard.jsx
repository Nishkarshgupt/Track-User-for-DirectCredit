import { useEffect, useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [tracks, setTracks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTracking(token);
  }, [navigate]);

  const fetchTracking = async (token) => {
    try {
      const res = await API.get('/tracking/all', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTracks(res.data);
    } catch (err) {
      console.error('Error fetching tracking:', err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition mb-6"
      >
        Logout
      </button>

      <h2 className="text-2xl font-bold mb-2">User Activity</h2>
      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Phone</th>
            <th className="border px-4 py-2">Type</th>
            <th className="border px-4 py-2">Page / Product</th>
            <th className="border px-4 py-2">Duration (s)</th>
            <th className="border px-4 py-2">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {tracks.length > 0 ? (
            tracks.map((t) => (
              <tr key={t._id} className="hover:bg-gray-100">
                <td className="border px-4 py-2">{t.user?.name || '-'}</td>
                <td className="border px-4 py-2">{t.user?.phone || '-'}</td>
                <td className="border px-4 py-2">{t.type || '-'}</td>
                <td className="border px-4 py-2">{t.page || t.productId || '-'}</td>
                <td className="border px-4 py-2">{t.duration || 0}</td>
                <td className="border px-4 py-2">
                  {new Date(t.timestamp).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center py-4">
                No user activity found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;