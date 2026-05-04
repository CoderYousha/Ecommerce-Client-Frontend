import { useContext, useEffect, useState } from "react";
import { useConstants } from "../../hooks/UseConstants";
import AuthContext from "../../context/AuthContext";
import { Box, CircularProgress, Pagination, Stack } from "@mui/material";
import { useWaits } from "../../hooks/UseWait";
import Fetch from "../../services/Fetch";
import { usePagination } from "../../hooks/UsePagination";
import MediaCard from "../../components/Card";
import { FormattedMessage } from "react-intl";
import { useNavigate, useParams } from "react-router-dom";

function OrderDetails() {
    const { language, host } = useConstants();
    const { wait, profile } = useContext(AuthContext);
    const { getWait, setGetWait } = useWaits();
    const [order, setOrder] = useState([]);
    const param = useParams();
    const navigate = useNavigate();

    const getOrder = async () => {
        let result = await Fetch(host + `/api/orders/${param.id}`, 'GET');

        if (result.status === 200) {
            setOrder(result.data.data.order);
        }

        setGetWait(false);
    }

    useEffect(() => {
        getOrder();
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
                                    <Box className="grid grid-cols-4 gap-x-2 gap-y-5 max-sm:grid-cols-1 max-sm:justify-items-center">
                                        {
                                            order.items.map((item, index) =>
                                                <MediaCard
                                                    key={index}
                                                    title={language === 'en'? item.product.name_en : item.product.name_ar}
                                                    description={
                                                        <Box>
                                                            <Box><FormattedMessage id="amount" />: <FormattedMessage id={item.amount} /></Box>
                                                        </Box>
                                                    }
                                                    btn1Name={<FormattedMessage id="view_details" />}
                                                    onClickBtn1={() => navigate(`/product/${item.product.id}`)}
                                                    subTitle={item.total_price + '$'}
                                                    image={host + '/' + item.product?.images[0]?.image}
                                                />
                                            )
                                        }
                                    </Box>
                                </Box>
                        }
                    </>
            }
        </>
    );
}

export default OrderDetails;