import { useContext, useEffect, useState } from "react";
import AuthContext from "../../context/AuthContext";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useConstants } from "../../hooks/UseConstants";
import { useWaits } from "../../hooks/UseWait";
import Fetch from "../../services/Fetch";
import { FormattedMessage } from "react-intl";
import { useNavigate } from "react-router-dom";

function Banners() {
    const { wait } = useContext(AuthContext);
    const { language, host } = useConstants();
    const { getWait, setGetWait } = useWaits();
    const [banners, setBanners] = useState([]);
    const navigate = useNavigate();

    const getBanners = async () => {
        let result = await Fetch(host + '/api/banners', 'GET');

        if (result.status === 200) {
            setBanners(result.data.data.banners);
        }

        setGetWait(false);
    }

    useEffect(() => {
        getBanners();
    }, []);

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
                                    {
                                        banners.map((banner, index) =>
                                            <Box className='w-5/6 mx-auto shadow-lg bg-white mb-20 rounded-lg cursor-pointer' onClick={() => navigate(`/banners/${banner.id}`)}>
                                                <img src={host + `/${banner.images[0].image}`} className="w-full h-96 rounded-lg rounded-b-none" />
                                                <Box className="flex justify-between text-gray-400 mx-5 mt-3 max-sm:flex-col">
                                                    <Typography fontWeight={800} variant="h6">{language === 'en' ? banner.name_en : banner.name_ar}</Typography>
                                                    <Box className="flex">
                                                        <Typography variant="body1"><FormattedMessage id="from" />: {banner.start_date}</Typography>
                                                        <Typography variant="body1" className="pl-3"><FormattedMessage id="to" />: {banner.end_date}</Typography>
                                                    </Box>
                                                </Box>
                                            </Box>
                                        )
                                    }
                                </Box>
                        }
                    </>
            }
        </>
    );
}

export default Banners;