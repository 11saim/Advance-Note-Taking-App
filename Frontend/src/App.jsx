import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import AuthProvider, { AuthContext } from "./context/AuthContext";
import Login from "./components/Login";
import Signup from "./components/Signup";
import NotesApp from "./components/NotesApp";

function ProtectedRoute({ children }) {
  const { state } = useContext(AuthContext);

  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-3 border-[#312EB5] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#7b7b7b] text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return state.isAuthenticated ? children : <Navigate to="/login" />;
}

function PublicRoute({ children }) {
  const { state } = useContext(AuthContext);

  if (state.isLoading) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-3 border-[#312EB5] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#7b7b7b] text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return state.isAuthenticated ? <Navigate to="/" /> : children;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <NotesApp />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
