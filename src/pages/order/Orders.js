import { useContext, useEffect, useState } from "react";
import { useConstants } from "../../hooks/UseConstants";
import AuthContext from "../../context/AuthContext";
import { Box, CircularProgress, Pagination, Stack } from "@mui/material";
import { useWaits } from "../../hooks/UseWait";
import Fetch from "../../services/Fetch";
import { usePagination } from "../../hooks/UsePagination";
import MediaCard from "../../components/Card";
import { FormattedMessage } from "react-intl";
import { useNavigate } from "react-router-dom";

function Orders() {
    const { language, host } = useConstants();
    const { wait, profile } = useContext(AuthContext);
    const { getWait, setGetWait } = useWaits();
    const [orders, setOrders] = useState([]);
    const { page, setPage, currentPage, setCurrentPage, totalPages, setTotalPages } = usePagination();
    const navigate = useNavigate();

    const getOrders = async () => {
        let result = await Fetch(host + `/api/orders?user_id=${profile.id}&page=${currentPage}`, 'GET');

        if (result.status === 200) {
            setOrders(result.data.data.orders);
            setCurrentPage(result.data.data.pagination.current_page);
            setTotalPages(result.data.data.pagination.last_page)
        }

        setGetWait(false);
    }

    const calculatePrice = (items) => {
        let price = 0;

        items.forEach(item => {
            price += item.total_price;
        });

        return price;
    }

    useEffect(() => {
        if (!wait)
            getOrders();
    }, [page, wait]);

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
                                            orders.map((order, index) =>
                                                <MediaCard
                                                    key={index}
                                                    title={'#' + order.id}
                                                    description={
                                                        <Box>
                                                            <Box><FormattedMessage id="order_status" />: <FormattedMessage id={order.status} /></Box>
                                                            <Box><FormattedMessage id="payment_status" />: <FormattedMessage id={order.payment_status} /></Box>
                                                            <Box><FormattedMessage id="location" />: {order.location.city + ', ' + order.location.street + ', ' + order.location.building}</Box>
                                                        </Box>
                                                    }
                                                    btn1Name={<FormattedMessage id="view_details" />}
                                                    btn2Name={<FormattedMessage id="cancel" />}
                                                    btn2Disable={order.status == 'canceled'}
                                                    subTitle={calculatePrice(order.items) + '$'}
                                                    onClickBtn1={() => navigate('/orders/' + order.id)}
                                                />
                                            )
                                        }
                                    </Box>
                                    <Stack className="!flex !justify-center text-center">
                                        <Pagination className="w-fit mx-auto" count={totalPages} onChange={(e, page) => setCurrentPage(page)} color="secondary" />
                                    </Stack>
                                </Box>
                        }
                    </>
            }
        </>
    );
}

export default Orders;