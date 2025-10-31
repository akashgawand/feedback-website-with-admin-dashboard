import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';           
import { apiGet, apiPost, apiPut } from '../api'; 

const Feedback=()=> {
  const [mode, setMode] = useState('add');      
  const [list, setList] = useState([]);        
  const [selectedId, setSelectedId] = useState(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const loadMyFeedback = async () => {
    const res = await apiGet('/feedback', true); 
    if (res?.success) setList(res.data || []);
  };
    
  useEffect(() => {
    loadMyFeedback();
  }, []);


  
  useEffect(() => {
    if (mode === 'edit' && list.length > 0) {
      setSelectedId(list[0].id);
      setContent(list[0].content || '');
    }
    if (mode === 'add') {
      setSelectedId(null);
      setContent('');
    }
  }, [mode, list]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      if (mode === 'add') {
        const res = await apiPost('/feedback', { content }, true); 

        if (res?.success) {
          setContent('');
          await loadMyFeedback();
          alert('Feedback submitted');
        } 
        else {
          alert(res?.message || 'Submit failed');
        }
      } 
      else {
      
        const res = await apiPut(`/feedback/${selectedId}`, { content }, true); // PUT /api/feedback/:id
        if (res?.success) {
          await loadMyFeedback();
          alert('Feedback updated');
        } else {
          alert(res?.message || 'Update failed');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 py-8 px-4 sm:px-6 lg:px-8">
      <Link className='text-orange-500 font-bold flex justify-end' to="/admin">Admin Panel --{">"} </Link>
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-amber-800 mb-6 text-center">Feedback</h2>

        <div className="flex space-x-4 mb-6">
          <button
            className={`flex-1 py-2 px-4 text-orange-700 rounded-md transition-colors focus:none focus:border-2  duration-200 bg-amber-100`}
            onClick={() => setMode('add')}
          >
            Add Feedback
          </button>
          <button
            className={`flex-1 py-2 px-4 text-orange-700 focus:none focus:border-2  rounded-md transition-colors duration-200 bg-amber-100 `}
            onClick={() => setMode('edit')}
          >
            Edit Feedback
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-amber-700 font-medium">Your Feedback:</label>

          {mode === 'edit' && (
            <select
              className="w-full p-2 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
              value={selectedId || ''}
              onChange={(e) => {
                const id = Number(e.target.value);
                setSelectedId(id);
                const item = list.find(f => f.id === id);
                setContent(item ? item.content : '');
              }}
            >
              {list.length === 0 && <option value="">No previous feedback</option>}
              {list.map(f => (
                <option key={f.id} value={f.id}>
                  id {f.id} — {new Date(f.created_at).toLocaleString()}
                </option>
              ))}
            </select>
          )}

          <textarea
            className="w-full p-3 border border-amber-300 rounded-md  resize-none"
            placeholder="Write your feedback here..."
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button 
            onClick={onSubmit} 
            disabled={loading}
            className={`w-full py-2 px-4 rounded-md text-white transition-colors duration-200 ${
              loading
                ? 'bg-amber-300 '
                : 'bg-amber-500 hover:bg-amber-600 active:bg-amber-700'
            }`}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Feedback;