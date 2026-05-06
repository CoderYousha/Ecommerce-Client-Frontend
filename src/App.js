import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './styles/colors.css';
import './styles/constants.css';
import './index.css';
import { useTheme } from '@mui/material/styles';
import AuthProvider from './providers/AuthProvider';
import Translation from './translation/Translation';
import { IntlProvider } from 'react-intl';
import { useConstants } from './hooks/UseConstants';
import AuthRoutes from './routes/AuthRoutes';
import AccountRoutes from './routes/AccountRoutes';
import HomeRoutes from './routes/HomeRoutes';
import { useEffect, useState } from 'react';
import { getToken, messaging, onMessage, onMessageListener } from './firebase';
import CheckLogin from './services/CheckLogin';
import Header from './components/Header';
import FavoriteRoutes from './routes/FavoriteRoutes';
import CartRoutes from './routes/CartRoutes';
import LocationRoutes from './routes/LocationRoutes';
import OrderRoutes from './routes/OrderRoutes';
import BannerRoutes from './routes/BannerRoutes';
import NotificationRoutes from './routes/NotificationRoutes';

function App() {
  const { language, host } = useConstants();
  const theme = useTheme();
  const messages = Translation();
  const [notifications, setNotifications] = useState([]);
  const [isNotify, setIsNotify] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      let result = await CheckLogin(host);
      if (result) {
        return true;
      } else {
        return false;
      }
    }

    if (checkLogin) {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          getToken(messaging, {
            vapidKey: "BNttm69KATfQtL_qvDYOoM548lMzIxLYqQOSov9Wy6W3bblCSIoqiNkK9PGjIAqkQ9ZWYgycZ2PHK56J5tpXf7o",
          }).then((currentToken) => {
            if (currentToken) {
              console.log("FCM Token:", currentToken);

              // Send Token to Laravel
              fetch(`${host}/client/notifications`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "Authorization": "Bearer " + localStorage.getItem('token')
                },
                body: JSON.stringify({ fcm_token: currentToken }),
              });
            }
          });
        }
      });

      // Recieve Notifications When Opening Website
      onMessage(messaging, (payload) => {
        console.log("Message received in foreground:", payload);
        alert(payload.notification.title + " - " + payload.notification.body);
      });

    }
  }, []);

  // useEffect(() => {
  //   onMessageListener().then(payload => {
  //     setIsNotify(true);
  //     // setNotifications(prev => [...prev, payload.notification]);
  //   });
  // }, [onMessageListener()]);

  return (
    <main>
      <div className="App" style={{ backgroundColor: theme.palette.background.default }}>
        <BrowserRouter>
          <IntlProvider locale={language} messages={messages[language]}>
            <Routes>
              {
                AuthRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={route.element} />
                )
              }
              {
                AccountRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider>{route.element}</AuthProvider>} />
                )
              }
              {
                HomeRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider>{route.element}</AuthProvider>} />
                )
              }
              {
                FavoriteRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider><Header />{route.element}</AuthProvider>} />
                )
              }
              {
                CartRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider><Header />{route.element}</AuthProvider>} />
                )
              }
              {
                LocationRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider><Header />{route.element}</AuthProvider>} />
                )
              }
              {
                OrderRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider><Header />{route.element}</AuthProvider>} />
                )
              }
              {
                BannerRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider><Header />{route.element}</AuthProvider>} />
                )
              }
              {
                NotificationRoutes().map((route, index) =>
                  <Route key={index} path={route.path} element={<AuthProvider><Header />{route.element}</AuthProvider>} />
                )
              }
            </Routes>
          </IntlProvider>
        </BrowserRouter>
      </div>
    </main>
  );
}

export default App;
