import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import NotFound from './pages/NotFound';
import Home from './pages/Home';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Cookies from 'js-cookie';
import Navbar from './components/Navbar';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import XO from './pages/XO';
import LeaderBoard from './pages/LeaderBoard';
function App() {
  const allCookies = Cookies.get();
  const cookiesArrays = Object.entries(allCookies);
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  useEffect(() => {
    const tokenFromCookies = cookiesArrays.find(([key]) => key === 'token')?.[1] || null;
    // console.log('Token from Cookies:', tokenFromCookies);
    setToken(tokenFromCookies);
  }, []);
  useEffect(() => {
    if (!token) return;
    // console.log('Token in State:', token);
    const decoded = jwtDecode(token);
    // console.log( 'Decoded Token:', decoded);

    setUser({
      name: decoded.name,
      picture: decoded.picture,
      email: decoded.email,
      id: decoded.sub
    });
  }, [token]);


  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <Router>
      <Navbar user={user} />

      <div style={{ padding: '0 20px' }}>
        {user? <Routes>
          <Route path="/" element={<XO user={user} />} />
          <Route path="/leaderboard" element={<LeaderBoard />} />
          <Route path="*" element={<NotFound />} />
        </Routes> : <Routes>
          <Route path="/" element={ <Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>}
       
        
      </div>
    </Router>
    </GoogleOAuthProvider>
  );
}

export default App;