import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import Register from './components/register.jsx'
import Login from './components/Login.jsx'
import Feedback from './components/Feedback.jsx';
import Admin from './components/Admin.jsx';


const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/feedback"
          element={
            <ProtectedRoute>
              <Feedback/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        
      </Routes>
    </BrowserRouter>
  )
}

export default App
