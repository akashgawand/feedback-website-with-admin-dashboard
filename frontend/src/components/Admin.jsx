
import  { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut, apiDelete } from "../api";

const Admin = () => {
    const [list, setList] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadFeedbacks();
    }, []);

    const loadFeedbacks = async () => {
        try {
            const res = await apiGet("/admin/feedback", true);
            if (res?.success) setList(res.data || []);
            else setMessage(res?.message || "Failed to load feedbacks");
        } catch (err) {
            console.error("Error loading feedbacks:", err);
            setMessage("Error loading feedbacks");
        }
    };

    const handleSelect = (item) => {
        setSelectedId(item.id);
        setContent(item.content || "");
        setMessage("");
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!content.trim()) return setMessage("Content is required");
        setLoading(true);
        try {
            const res = await apiPost("/feedback", { content }, true); 
            if (res?.success) {
                setContent("");
                await loadFeedbacks();
                setMessage("Feedback added");
            } else setMessage(res?.message || "Add failed");
        } catch (err) {
            console.error(err);
            setMessage("Error adding feedback");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!selectedId) return setMessage("Select feedback to edit");
        if (!content.trim()) return setMessage("Content is required");
        setLoading(true);
        try {
            
            let res = await apiPut(`/admin/feedback/${selectedId}`, { content }, true);
            
            if (!res || res?.success === false) {
                res = await apiPut(`/admin/feedback`, { id: selectedId, content }, true);
            }

            if (res?.success) {
                setSelectedId(null);
                setContent("");
                await loadFeedbacks();
                setMessage("Feedback updated");
            } else setMessage(res?.message || "Update failed");
        } catch (err) {
            console.error(err);
            setMessage("Error updating feedback");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this feedback?")) return;
        setLoading(true);
        try {
            
            let res = await apiDelete(`/admin/feedback/${id}`, true);
            
            if (!res || res?.success === false) {
                res = await apiDelete(`/feedback/${id}`, true);
            }
            if (res?.success) {
                await loadFeedbacks();
                setMessage("Feedback deleted");
            } else setMessage(res?.message || "Delete failed");
        } catch (err) {
            console.error(err);
            setMessage("Error deleting feedback");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-amber-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-amber-800">Admin Feedback Dashboard</h1>
                    <div className="text-sm text-amber-600">Manage feedback (add / edit / delete)</div>
                </div>

                {message && (
                    <div className="mb-4 p-3 rounded text-sm bg-amber-100 text-amber-800">{message}</div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow p-4">
                            <table className="w-full table-auto">
                                <thead>
                                    <tr className="text-left text-sm text-amber-700 border-b">
                                        <th className="py-2">ID</th>
                                        <th className="py-2">User</th>
                                        <th className="py-2">Content</th>
                                        <th className="py-2">Created</th>
                                        <th className="py-2">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {list.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="py-4 text-center text-sm text-amber-600">
                                                No feedback found
                                            </td>
                                        </tr>
                                    )}
                                    {list.map((f) => (
                                        <tr key={f.id} className="align-top border-b last:border-b-0">
                                            <td className="py-3 text-sm text-amber-700">{f.id}</td>
                                            <td className="py-3 text-sm text-amber-700">{f.username || f.user_id}</td>
                                            <td className="py-3 text-sm text-amber-700">{f.content}</td>
                                            <td className="py-3 text-sm text-amber-500">{new Date(f.created_at).toLocaleString()}</td>
                                            <td className="py-3 text-sm">
                                                <button
                                                    onClick={() => handleSelect(f)}
                                                    className="mr-2 px-3 py-1 bg-amber-200 text-amber-800 rounded hover:bg-amber-300"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(f.id)}
                                                    className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <div className="bg-white rounded-lg shadow p-4">
                            <h3 className="font-semibold text-amber-800 mb-3">{selectedId ? "Edit Feedback" : "Add Feedback"}</h3>
                            <form onSubmit={selectedId ? handleUpdate : handleAdd}>
                                <textarea
                                    className="w-full p-3 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none mb-3"
                                    rows={6}
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                />

                                <div className="flex space-x-2">
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className={`flex-1 py-2 px-3 rounded text-white ${loading ? 'bg-amber-300' : 'bg-amber-500 hover:bg-amber-600'}`}
                                    >
                                        {selectedId ? (loading ? 'Updating...' : 'Update') : (loading ? 'Adding...' : 'Add')}
                                    </button>

                                    {selectedId && (
                                        <button
                                            type="button"
                                            onClick={() => { setSelectedId(null); setContent(""); setMessage(""); }}
                                            className="py-2 px-3 rounded border border-amber-300 text-amber-700"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
