import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

const App = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false); // ✅ wait until Firebase finishes

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthChecked(true); // ✅ auth state is ready
    });

    return () => unsubscribe();
  }, []);

  if (!authChecked) return <p>Loading...</p>; // ✅ prevent flashing

  return (
    <Routes>
      {currentUser ? (
        <>
          <Route path="/" element={<Home />} />
          <Route path="/play/:id" element={<Player />} />
          <Route path="/login" element={<Login />} /> {/* optional: can redirect */}
        </>
      ) : (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Login />} /> {/* redirect unknown paths to login */}
        </>
      )}
    </Routes>
  );
};

export default App;
