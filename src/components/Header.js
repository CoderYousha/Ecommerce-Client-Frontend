import { Box, Divider, Typography } from "@mui/material";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { FormattedMessage, useIntl } from "react-intl";
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import SwipeableTemporaryDrawer from "./Drawer";
import LogoutIcon from '@mui/icons-material/Logout';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import { usePopups } from "../hooks/UsePopups";
import LogoutPopup from "../popup/Logout";
import Logo from "../images/logo/logo.png";
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import { onMessageListener } from "../firebase";

function Header({ setSearch, searchInput = false}) {
    const { wait, profile } = useContext(AuthContext);
    const intl = useIntl();
    const navigate = useNavigate();
    const { setPopup } = usePopups();
    const [isNotify, setIsNotify] = useState(false);

    useEffect(() => {
        onMessageListener().then(payload => {
            setIsNotify(true);
            // setNotifications(prev => [...prev, payload.notification]);
        });
    }, [onMessageListener()]);

    return (
        <>
            {
                !wait &&
                <Box>
                    <Box className='flex justify-between w-full px-10 py-5 max-sm:hidden'>
                        {/* <Typography variant="h4" fontWeight={800} className="text-purple-500 cursor-pointer" onClick={() => navigate('/main')}>Ecommerce</Typography> */}
                        <img src={Logo} className="h-20 cursor-pointer" onClick={() => navigate('/main')} />
                        <Box className='flex justify-between w-4/5'>
                            <Box className='flex items-center w-2/6 relative'>
                                {
                                    searchInput &&
                                    <>
                                        <input onChange={(e) => setSearch(e.target.value)} className="w-full py-3 indent-11 rounded-lg bg-purple-100 outline-none" placeholder={intl.formatMessage({ id: "search_product" })} />
                                        <SearchOutlinedIcon className="absolute left-3 top-1/2 -translate-y-1/2 !text-purple-700" />
                                    </>
                                }
                            </Box>
                            <Box className='flex items-center cursor-pointer'>
                                <PersonOutlinedIcon fontSize="medium" className="!text-purple-500" />
                                <Typography variant="body1" className="text-purple-500 !ml-1" onClick={() => navigate('/profile')}>{profile.full_name}</Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer relative'>
                                {
                                    isNotify &&
                                    <Box className='bg-purple-500 w-2 h-2 rounded-full absolute left-3 top-8'></Box>
                                }
                                <NotificationsNoneOutlinedIcon fontSize="medium" className="!text-purple-500" />
                                <Typography variant="body1" className="text-purple-500 !ml-1" onClick={() => {setIsNotify(false); navigate('/notifications')}}><FormattedMessage id="notifications" /></Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer'>
                                <CampaignOutlinedIcon fontSize="medium" className="!text-purple-500" />
                                <Typography variant="body1" className="text-purple-500 !ml-1" onClick={() => navigate('/banners')}><FormattedMessage id="banners" /></Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer' onClick={() => navigate('/cart')}>
                                <ShoppingCartOutlinedIcon className="!text-purple-500" />
                                <Typography variant="body2" className="text-purple-500 !ml-1"><FormattedMessage id="cart" /></Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer' onClick={() => navigate('/location')}>
                                <LocationOnOutlinedIcon className="!text-purple-500" />
                                <Typography variant="body2" className="text-purple-500 !ml-1"><FormattedMessage id="location" /></Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer' onClick={() => navigate('/orders')}>
                                <InboxOutlinedIcon className="!text-purple-500" />
                                <Typography variant="body2" className="text-purple-500 !ml-1"><FormattedMessage id="orders" /></Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer' onClick={() => navigate('/favorite')}>
                                <FavoriteBorderOutlinedIcon className="!text-purple-500" />
                                <Typography variant="body2" className="text-purple-500 !ml-1"><FormattedMessage id="favorite" /></Typography>
                            </Box>
                            <Box className='flex items-center cursor-pointer' onClick={() => setPopup('logouts', 'flex')}>
                                <LogoutIcon className="!text-purple-500" />
                                <Typography variant="body2" className="text-purple-500 !ml-1"><FormattedMessage id="logout" /></Typography>
                            </Box>
                        </Box>
                    </Box>
                    <Box className="hidden justify-between items-center w-full px-10 py-5 max-sm:flex">
                        <SwipeableTemporaryDrawer />
                        {
                            searchInput &&
                            <Box className='flex items-center w-4/5 relative'>
                                <input className="w-full py-3 indent-11 rounded-lg bg-purple-100 outline-none" placeholder={intl.formatMessage({ id: "search_product" })} />
                                <SearchOutlinedIcon className="absolute left-3 top-1/2 -translate-y-1/2 !text-purple-700" />
                            </Box>
                        }
                    </Box>
                    <Divider />
                </Box>
            }

            <Box id="logouts" className="w-screen h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center max-sm:left-0" sx={{ zIndex: 1000 }}>
                <LogoutPopup onClickCancel={() => setPopup('logouts', 'none')} />
            </Box>
        </>
    );
}

export default Header;