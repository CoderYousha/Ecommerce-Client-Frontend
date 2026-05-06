import * as React from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import { faLock } from '@fortawesome/free-solid-svg-icons';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { useIntl } from 'react-intl';
import LogoutPopup from '../popup/Logout';
import { usePopups } from '../hooks/UsePopups';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';

export default function SwipeableTemporaryDrawer() {
     const navigate = useNavigate();
     const intl = useIntl();
     const { setPopup } = usePopups();

     const items1 = [
          {
               "text": "home",
               "icon": <HomeOutlinedIcon className='text-purple-500' icon={faLock} />,
               "path": "/main"
          },
          {
               "text": "Profile",
               "icon": <AccountCircleOutlinedIcon className='text-purple-500' />,
               "path": "/profile"
          },
          {
               "text": "location",
               "icon": <LocationOnOutlinedIcon className='text-purple-500' />,
               "path": "/location"
          },
          {
               "text": "cart",
               "icon": <ShoppingCartOutlinedIcon className='text-purple-500' icon={faLock} />,
               "path": "/carts"
          },
          {
               "text": "orders",
               "icon": <InboxOutlinedIcon className='text-purple-500' icon={faLock} />,
               "path": "/orders"
          },
          {
               "text": "favorite",
               "icon": <FavoriteBorderOutlinedIcon className='text-purple-500' icon={faLock} />,
               "path": "/favorite"
          },
          {
               "text": "banners",
               "icon": <CampaignOutlinedIcon className='text-purple-500' icon={faLock} />,
               "path": "/banners"
          },
          {
               "text": "notifications",
               "icon": <NotificationsNoneOutlinedIcon className='text-purple-500' icon={faLock} />,
               "path": "/notifications"
          },
     ];

     const [state, setState] = React.useState({
          left: false,
     });

     const toggleDrawer = (anchor, open) => (event) => {
          if (
               event &&
               event.type === 'keydown' &&
               (event.key === 'Tab' || event.key === 'Shift')
          ) {
               return;
          }

          setState({ ...state, [anchor]: open });
     };

     const list = (anchor) => (
          <Box
               sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 250 }}
               role="presentation"
               onKeyDown={toggleDrawer(anchor, false)}
          >
               <List>
                    {
                         items1.map((item, index) =>
                              <ListItem key={index} disablePadding>
                                   <ListItemButton onClick={() => navigate(item.path)}>
                                        <ListItemIcon>
                                             {item.icon}
                                        </ListItemIcon>
                                        <ListItemText primary={intl.formatMessage({ id: item.text })} />
                                   </ListItemButton>
                              </ListItem>
                         )
                    }
               </List>
               <List>
                    <ListItem disablePadding>
                         <ListItemButton onClick={() => setPopup('logout', 'flex')}>
                              <ListItemIcon>
                                   <LogoutIcon className='text-purple-500' />
                              </ListItemIcon>
                              <ListItemText primary="Logout" />
                         </ListItemButton>
                    </ListItem>
               </List>
          </Box>
     );

     return (
          <div>
               <React.Fragment>
                    <Button onClick={toggleDrawer("left", true)} color='white'><MenuIcon sx={{ color: "purple" }} /></Button>
                    <SwipeableDrawer
                         anchor={"left"}
                         open={state["left"]}
                         onClose={toggleDrawer("left", false)}
                         onOpen={toggleDrawer("left", true)}
                    >
                         {list("left")}
                    </SwipeableDrawer>
               </React.Fragment>

               <Box id="logout" className="w-screen h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center max-sm:left-0" sx={{ zIndex: 1000 }}>
                    <LogoutPopup onClickCancel={() => setPopup('logout', 'none')} />
               </Box>
          </div>
     );
}