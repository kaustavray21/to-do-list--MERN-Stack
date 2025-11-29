import React, { useState, useEffect } from 'react';

interface User {
    _id: string;
    name: string;
}

export default function App() {
    const [name, setName] = useState('');
    const [users, setUsers] = useState<User[]>([]);
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchUsers = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/names');
            const data = await res.json();
            setUsers(data);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            console.error('Failed to fetch users');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        setLoading(true);
        setStatus('');

        try {
            const response = await fetch('http://localhost:5000/api/names', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name }),
            });

            if (response.ok) {
                setStatus('success');
                setName('');
                fetchUsers();
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id: string) => {
        try {
            await fetch(`http://localhost:5000/api/names/${id}`, { method: 'DELETE' });
            fetchUsers();
        } catch (error) {
            console.error('Failed to delete user');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
            <div className="w-full max-w-sm bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <div className="w-10 h-10 mb-4 text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                </div>

                <h5 className="mb-2 text-2xl font-bold tracking-tight text-slate-900">
                    Minimal Todo List MERN Stack
                </h5>

                <p className="mb-6 font-normal text-slate-600">
                    Add an item List in the textbox
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block mb-2 text-sm font-medium text-slate-700">
                            Add New item
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 outline-none"
                            placeholder="Enter name..."
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !name}
                        className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-6"
                    >
                        {loading ? 'Saving...' : 'Add User'}
                    </button>
                </form>

                <div className="border-t border-slate-100 pt-4">
                    <h6 className="text-sm font-semibold text-slate-900 mb-3">Recent Users</h6>
                    {users.length === 0 ? (
                        <p className="text-sm text-slate-400 italic">No users found yet.</p>
                    ) : (
                        <ul className="space-y-2">
                            {users.map((user) => (
                                <li key={user._id} className="flex items-center justify-between text-sm text-slate-600 bg-slate-50 p-2 rounded-md">
                                    <div className="flex items-center">
                                        <span className="w-2 h-2 bg-slate-400 rounded-full mr-3"></span>
                                        {user.name}
                                    </div>
                                    <button
                                        onClick={() => deleteUser(user._id)}
                                        className="text-slate-400 hover:text-red-600 font-bold px-2"
                                        title="Delete"
                                    >
                                        ✕
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}