import { useContext, useEffect, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { useWaits } from "../../hooks/UseWait";
import Fetch from "../../services/Fetch";
import { useConstants } from "../../hooks/UseConstants";
import { Box, CircularProgress, Pagination, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { usePagination } from "../../hooks/UsePagination";
import { onMessageListener } from "../../firebase";
import { FormattedMessage } from "react-intl";

function Notifications() {
    const { host, language } = useConstants();
    const { wait } = useContext(AuthContext);
    const { getWait, setGetWait } = useWaits();
    const [notifications, setNotifications] = useState([]);
    const [liveNotifications, setLiveNotifications] = useState([]);
    const [liveNotificationData, setLiveNotificationData] = useState([]);
    const { totalPages, setTotalPages, currentPage, setCurrentPage } = usePagination();
    const navigate = useNavigate();

    const getNotifications = async () => {
        let result = await Fetch(host + `/client/notifications?page=${currentPage}`, 'GET');

        if (result.status === 200) {
            setNotifications(result.data.data.notifications);
            setTotalPages(result.data.data.pagination.last_page);
        }

        setGetWait(false);
    }

    useEffect(() => {
        getNotifications();
    }, [currentPage]);

    useEffect(() => {
        onMessageListener().then(payload => {
            setLiveNotifications(prev => [payload.notification, ...prev]);
            setLiveNotificationData(prev => [payload.data, ...prev]);
        });
    }, [onMessageListener()]);

    return (
        <>
            {
                wait ?
                    <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                        <CircularProgress className="!text-purple-500" size={70} />
                    </Box>
                    :
                    <>
                        {
                            getWait ?
                                <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                                    <CircularProgress className="!text-purple-500" size={70} />
                                </Box>
                                :
                                <Box className="p-5" dir={language === 'en' ? 'ltr' : 'rtl'}>
                                    <Box className='flex flex-col gap-y-3 my-3'>
                                        {
                                            liveNotifications.map((notification, index) =>
                                                <Box className='bg-white shadow-xl rounded-lg flex items-center gap-x-10 p-5 cursor-pointer relative' onClick={() => navigate(liveNotificationData[index].link)}>
                                                    <Typography variant="body1" className="absolute right-2 top-1 text-gray-500"><FormattedMessage id="now"/></Typography>
                                                    <Box className='flex items-center gap-x-2'>
                                                        <Box className='w-10 h-10 flex justify-center items-center text-lg font-bold rounded-full bg-gray-400 text-white'>{notification.title.charAt(0)}</Box>
                                                        <Typography variant="h6">{notification.title}</Typography>
                                                    </Box>
                                                    <Typography variant="body1">{language === 'en' ? notification.body : notification.description_ar}</Typography>
                                                </Box>
                                            )
                                        }
                                    </Box>
                                    <Box className='flex flex-col gap-y-3'>
                                        {
                                            notifications.map((notification, index) =>
                                                <Box className='bg-white shadow-xl rounded-lg flex items-center gap-x-10 p-5 cursor-pointer relative' onClick={() => navigate(notification.link)}>
                                                    <Typography variant="body1" className="absolute right-2 top-1 text-gray-500">{notification.created_at}</Typography>
                                                    <Box className='flex items-center gap-x-2'>
                                                        <Box className='w-10 h-10 flex justify-center items-center text-lg font-bold rounded-full bg-gray-400 text-white'>{notification.name_en.charAt(0)}</Box>
                                                        <Typography variant="h6">{language === 'en' ? notification.name_en : notification.name_ar}</Typography>
                                                    </Box>
                                                    <Typography variant="body1">{language === 'en' ? notification.description_en : notification.description_ar}</Typography>
                                                </Box>
                                            )
                                        }
                                    </Box>
                                    <Stack className="!flex !justify-center text-center mt-5">
                                        <Pagination className="w-fit mx-auto" count={totalPages} onChange={(e, page) => setCurrentPage(page)} color="secondary" />
                                    </Stack>
                                </Box>
                        }
                    </>
            }
        </>
    );
}

export default Notifications;