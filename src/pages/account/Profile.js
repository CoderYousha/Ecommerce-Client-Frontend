import { Box, Button, CircularProgress, ListItemIcon, Menu, MenuItem, Switch, Typography, useTheme } from "@mui/material";

import 'react-phone-input-2/lib/style.css'
import { useConstants } from "../../hooks/UseConstants";
import { FormattedMessage } from "react-intl";
import { usePopups } from "../../hooks/UsePopups";
import { useWaits } from "../../hooks/UseWait";
import { useContext, useState } from "react";
import SyImage from '../../images/flags/sy.png';
import AuImage from '../../images/flags/au.png';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import GppGoodOutlinedIcon from '@mui/icons-material/GppGoodOutlined';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';
import GTranslateOutlinedIcon from '@mui/icons-material/GTranslateOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import AuthContext from "../../context/AuthContext";
import UpdateProfile from "../../popup/UpdateProfile.js";
import useSnackBar from "../../hooks/UseSnackBar";
import SnackbarAlert from "../../components/SnackBar";
import UpdatePassword from "../../popup/UpdatePassword.js";
import Fetch from "../../services/Fetch.js";
import { buildUpdateProfileFormData } from "../../helper/UpdateProfileFormData.js";
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import InboxIcon from '@mui/icons-material/Inbox';

function Profile() {
    const theme = useTheme();
    const { wait, profile } = useContext(AuthContext);
    const { language, host } = useConstants();
    const { openSnackBar, type, message, setOpenSnackBar, setSnackBar } = useSnackBar();
    const { setPopup } = usePopups();
    const { sendWait, setSendWait } = useWaits();
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const [lang, setLang] = useState(language);

    {/* Open Language Menue */ }
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    {/* Close Language Menue */ }
    const handleClose = () => {
        setAnchorEl(null);
    };

    const changeLanguage = async (language) => {
        setSendWait(true);

        const formData = buildUpdateProfileFormData({
            fullName: profile.full_name,
            email: profile.email,
            phone: profile.phone,
            whatsappPhone: profile.whatsapp_phone,
            language: language
        });

        let result = await Fetch(host + '/api/profile', 'post', formData);

        if (result.status === 200) {
            setSnackBar('success', <FormattedMessage id="updated_success" />);
            localStorage.setItem('language', language);
            handleClose();
            window.location.reload();
        } else if (result.status === 422) {
            setSnackBar('error', result.data.errors[0]);
        }

        setSendWait(false);
    }

    return (
        <>
            {
                wait ?
                    <Box className="w-full h-screen relative flex justify-center items-center">
                        <CircularProgress className="!text-purple-500" size={70} />
                    </Box>
                    :
                    <Box className="w-full px-5">
                        {/* Profile Information */}
                        <Box sx={{ background: theme.palette.mode === 'dark' ? theme.palette.background.paper : language === 'en' ? 'linear-gradient(to left, #A855F7, #C491F7, white 80%)' : 'linear-gradient(to right, #2563EA, #85A4E8, white 80%)', flexDirection: language === 'en' && 'row-reverse' }} className="h-48 py-5 px-5 rounded-xl mt-10 flex justify-between items-center shadow-lg max-sm:min-h-52 max-sm:flex-col" dir="rtl">
                            <Box className="flex items-center" sx={{ flexDirection: language === 'en' && 'row-reverse' }}>
                                {
                                    profile.image ?
                                        <Box className="w-14 h-14 text-white rounded-full flex justify-center items-center">
                                            <img src={host + '/' + profile.image} className="w-full h-full rounded-full" />
                                        </Box>
                                        :
                                        <Box className="w-14 h-14 text-white rounded-full bg-purple-500 flex justify-center items-center">
                                            <PermIdentityIcon fontSize="large" />
                                        </Box>
                                }
                                <Box className="mr-5 flex flex-col">
                                    <Box className="flex items-center" sx={{ flexDirection: language === 'en' && 'row-reverse' }}>
                                        <Typography variant="h5" fontWeight={800} className="">{profile.full_name}</Typography>
                                        <Typography variant="body2" className="!text-purple-600 w-fit h-full bg-purple-200 px-2 py-1 rounded-full !mx-3"><FormattedMessage id="client" /></Typography>
                                    </Box>
                                    <Box className="flex items-center my-5 max-sm:hidden" sx={{ flexDirection: language === 'en' && 'row-reverse' }}>
                                        <EmailOutlinedIcon className="ml-5" />
                                        <Typography variant="body2" className="!ml-5">{profile.email}</Typography>
                                        <LocalPhoneOutlinedIcon className="ml-5" />
                                        <Typography variant="body2" dir="ltr" className="!ml-5">+{profile.phone}</Typography>
                                        <WhatsAppIcon className="ml-5" />
                                        <Typography variant="body2" dir="ltr" className="!ml-5">+{profile.whatsapp_phone}</Typography>
                                    </Box>
                                    <Button sx={{ backgroundImage: 'linear-gradient(to right, #C491F7, #A855F7)' }} className="!rounded-full max-sm:w-full" variant="contained" onClick={() => setPopup('update', 'flex')}>
                                        <EditOutlinedIcon />
                                        <FormattedMessage id="update_profile" />
                                    </Button>
                                </Box>
                            </Box>
                            <Box className="h-full flex flex-col justify-between max-sm:flex-row max-sm:w-full max-sm:mt-5 max-sm:hidden">
                                <Box className="max-sm:flex">
                                    <Typography className="text-gray-400 max-sm:text-black max-sm:!ml-5" variant="body2"><FormattedMessage id="member_since" /></Typography>
                                    <Typography className="text-white max-sm:text-gray-600" variant="body2">{profile.created_at.split('T')[0]}</Typography>
                                </Box>
                            </Box>
                        </Box>

                        {/* Client Roles & Profile Management */}
                        <Box className="" dir="rtl">
                            {/* Permissions & Access */}
                            <Box sx={{ backgroundColor: theme.palette.background.paper, float: language === 'en' && 'left !important' }} className="mt-10 w-7/12 rounded-xl px-4 py-4 float-right max-sm:float-none max-sm:w-full" dir={language === 'en' ? 'ltr' : 'rtl'}>
                                <Box className="flex items-center">
                                    <AdminPanelSettingsOutlinedIcon fontSize="large" />
                                    <Typography variant="h6" fontWeight={800} className="!mr-2"><FormattedMessage id="permissions_access" /></Typography>
                                </Box>
                                <Box className="mt-5 grid grid-cols-2 gap-x-5 gap-y-7 max-sm:grid-cols-1">
                                    <Box className="h-24 flex items-center justify-between px-3 rounded-3xl bg-gray-100 overflow-hidden relative shadow-sm" sx={{ boxShadow: theme.palette.mode === 'dark' ? '5px 0px 4px -3px gray' : '5px 0px 4px -3px #A855F7' }}>
                                        <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -top-5 -right-6"></Box>
                                        <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -bottom-5 -left-6"></Box>
                                        <Box className="flex items-center">
                                            <ShoppingCartOutlinedIcon fontSize="large" className="mr-2 text-purple-500" />
                                            <Box className="mr-5">
                                                <Typography variant="h6" fontWeight={800} className="text-black"><FormattedMessage id="cart_management" /></Typography>
                                                <Typography variant="body2" className="text-gray-500 !mt-5"><FormattedMessage id="cart_management_description" /></Typography>
                                            </Box>
                                        </Box>
                                        <Switch color="success" checked={true} />
                                    </Box>
                                    <Box className="h-24 flex items-center justify-between px-3 rounded-3xl bg-gray-100 overflow-hidden relative" sx={{ boxShadow: theme.palette.mode === 'dark' ? '5px 0px 4px -3px gray' : '5px 0px 4px -3px #A855F7' }}>
                                        <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -top-5 -right-6"></Box>
                                        <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -bottom-5 -left-6"></Box>
                                        <Box className="flex items-center">
                                            <InboxIcon fontSize="large" className="mr-2 text-purple-500" />
                                            <Box className="mr-5">
                                                <Typography variant="h6" fontWeight={800} className="text-black"><FormattedMessage id="order_management" /></Typography>
                                                <Typography variant="body2" className="text-gray-500 !mt-5"><FormattedMessage id="order_management_description" /></Typography>
                                            </Box>
                                        </Box>
                                        <Switch color="success" checked={true} />
                                    </Box>
                                </Box>
                            </Box>

                            {/* Security & Settings */}
                            <Box sx={{ backgroundColor: theme.palette.background.paper, float: language === 'en' ? 'right' : 'left' }} className="mt-10 w-4/12 rounded-xl px-4 py-4 float-left max-sm:float-none max-sm:w-full" dir={language === 'en' ? 'ltr' : "rtl"}>
                                <Box className="flex items-center">
                                    <GppGoodOutlinedIcon fontSize="large" />
                                    <Typography variant="h6" fontWeight={800} className="!mr-2"><FormattedMessage id="security_settings" /></Typography>
                                </Box>
                                <Box className="h-24 flex items-center justify-between px-3 rounded-3xl bg-gray-100 overflow-hidden relative shadow-sm mt-5 cursor-pointer" onClick={() => setPopup('update-password', 'flex')} sx={{ boxShadow: theme.palette.mode === 'dark' ? '10px 0px gray' : '10px 0px #A855F7' }}>
                                    <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -top-5 -right-6 !z-0"></Box>
                                    <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -bottom-5 -left-6 !z-0"></Box>
                                    <Box className="flex items-center">
                                        <LockOpenOutlinedIcon fontSize="large" className="mr-2 text-purple-500" />
                                        <Box className="mr-5">
                                            <Typography variant="h6" fontWeight={800} className="text-black"><FormattedMessage id="reset_password" /></Typography>
                                            <Typography variant="body2" className="text-gray-500 !mt-5"><FormattedMessage id="reset_password_description" /></Typography>
                                        </Box>
                                    </Box>
                                </Box>
                                <Box className="h-24 flex items-center justify-between px-3 rounded-3xl bg-gray-100 overflow-hidden relative shadow-sm mt-5 cursor-pointer" onClick={handleClick} sx={{ boxShadow: theme.palette.mode === 'dark' ? '10px 0px gray' : '10px 0px #A855F7' }}>
                                    <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -top-5 -right-6"></Box>
                                    <Box className="w-12 h-12 rounded-full bg-gray-300 absolute -bottom-5 -left-6"></Box>
                                    <Box className="flex items-center">
                                        <GTranslateOutlinedIcon fontSize="large" className="mr-2 text-purple-500" />
                                        <Box className="mr-5">
                                            <Typography variant="h6" fontWeight={800} className="text-black"><FormattedMessage id="system_language" /></Typography>
                                            <Typography variant="body2" className="text-gray-500 !mt-5"><FormattedMessage id="system_language_description" /></Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                        {/* Languages Menu */}
                        <Menu
                            anchorEl={anchorEl}
                            id="account-menu"
                            open={open}
                            onClose={handleClose}
                            slotProps={{
                                paper: {
                                    elevation: 0,
                                    sx: {
                                        overflow: 'visible',
                                        filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                        mt: 1.5,
                                        width: '30%',
                                        '& .MuiAvatar-root': {
                                            width: 32,
                                            height: 32,
                                            ml: -0.5,
                                            mr: 1,
                                        },
                                        '&::before': {
                                            content: '""',
                                            display: 'block',
                                            position: 'absolute',
                                            top: 0,
                                            right: 14,
                                            width: 10,
                                            height: 10,
                                            bgcolor: 'background.paper',
                                            transform: 'translateY(-50%) rotate(45deg)',
                                            zIndex: 0,
                                        },
                                    },
                                },
                            }}
                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                            dir="rtl"
                        >
                            <MenuItem sx={{ background: lang === 'en' && '#F3F4F6' }} onClick={() => changeLanguage('en')}>
                                <ListItemIcon className="ml-5">
                                    {
                                        sendWait && lang === 'en' ?
                                            <CircularProgress size={20} className="" color="white" />
                                            :
                                            <img src={AuImage} />
                                    }
                                </ListItemIcon>
                                <FormattedMessage id="english_language" />
                            </MenuItem>
                            <MenuItem sx={{ background: lang === 'ar' && '#F3F4F6' }} className="!mt-5" onClick={() => changeLanguage('ar')}>
                                <ListItemIcon className="ml-5">
                                    {
                                        sendWait && lang === 'ar' ?
                                            <CircularProgress size={20} className="" color="white" />
                                            :
                                            <img src={SyImage} />
                                    }
                                </ListItemIcon>
                                <FormattedMessage id="arabic_language" />
                            </MenuItem>
                        </Menu>
                    </Box>
            }

            {/* Update Profile Popup */}
            <Box id="update" className="w-screen h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center">
                <UpdateProfile onClickCancel={() => setPopup('update', 'none')} setSnackBar={setSnackBar} />
            </Box>

            {/* Update Password Popup */}
            <Box id="update-password" className="w-screen h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center">
                <UpdatePassword onClickCancel={() => setPopup('update-password', 'none')} setSnackBar={setSnackBar} />
            </Box>

            {/* Snackbar Alert */}
            <SnackbarAlert open={openSnackBar} message={message} severity={type} onClose={() => setOpenSnackBar(false)} />
        </>
    );
}

export default Profile;