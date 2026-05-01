import { useContext, useEffect, useState } from "react";
import { useConstants } from "../../hooks/UseConstants";
import Fetch from "../../services/Fetch";
import AuthContext from "../../context/AuthContext";
import { useWaits } from "../../hooks/UseWait";
import { Avatar, Box, Button, CircularProgress, Typography } from "@mui/material";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined';
import SnackbarAlert from "../../components/SnackBar";
import useSnackBar from "../../hooks/UseSnackBar";
import { FormattedMessage } from "react-intl";
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import Ordering from "../../popup/Ordering";
import { usePopups } from "../../hooks/UsePopups";

function Cart() {
    const { wait } = useContext(AuthContext);
    const { host, language } = useConstants();
    const { setPopup } = usePopups();
    const [carts, setCarts] = useState([]);
    const { getWait, setGetWait } = useWaits();
    const { openSnackBar, type, message, setSnackBar, setOpenSnackBar } = useSnackBar();

    const getCarts = async () => {
        let result = await Fetch(host + '/client/carts', 'GET', null);

        if (result.status === 200) {
            setCarts(result.data.data.carts);
        }

        setGetWait(false);
    }

    const increase = async (id) => {
        let result = await Fetch(host + `/client/carts/${id}/increase`, 'POST');

        if (result.status === 200) {
            setCarts((prevCarts) => prevCarts.map(prevCart => prevCart.id === id ? { ...prevCart, amount: prevCart.amount + 1 } : prevCart));
            setSnackBar('success', <FormattedMessage id="updated_success" />);
        }
    }

    const decrease = async (id) => {
        let result = await Fetch(host + `/client/carts/${id}/decrease`, 'POST');

        if (result.status === 200) {
            setCarts(prevCarts => prevCarts.map(prevCart => prevCart.id === id ? { ...prevCart, amount: prevCart.amount - 1 } : prevCart));
            setSnackBar('success', <FormattedMessage id="updated_success" />);
        }
    }

    const deleteCart = async (id) => {
        let result = await Fetch(host + `/client/carts/${id}`, 'DELETE');

        if (result.status === 200) {
            setCarts(prevCarts => prevCarts.filter((prevCart) => prevCart.id !== id));

            setSnackBar('success', <FormattedMessage id="deleted_success" />);
        }
    }

    useEffect(() => {
        getCarts();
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
                                        carts.map((cart, index) =>
                                            <Box key={index} className="w-1/2 mx-auto mb-5 rounded-lg shadow-md px-3 py-5 flex justify-between items-center max-sm:w-full">
                                                <Box className="flex items-center">
                                                    <Avatar src={host + `/${cart.product?.images[0]?.image}`} className="!scale-125 float-right" />
                                                    <Box className="w-fit h-fit ml-5">
                                                        <Typography className="w-fit" fontWeight={800} variant="h6">{language === 'en' ? cart.product.name_en : cart.product.name_ar}</Typography>
                                                        <Typography className="w-fit" variant="h6" color="success">{cart.product.price * cart.amount}$</Typography>
                                                    </Box>
                                                </Box>

                                                <Box className="flex items-center">
                                                    <Box className="flex flex-col items-center justify-between h-full mr-5">
                                                        <AddCircleIcon className="text-purple-500 cursor-pointer" onClick={() => increase(cart.id)} />
                                                        {cart.amount}
                                                        <RemoveCircleOutlinedIcon className="text-purple-500 cursor-pointer" onClick={() => decrease(cart.id)} />
                                                    </Box>
                                                    <DeleteOutlinedIcon fontSize="large" color="error" className="cursor-pointer" onClick={() => deleteCart(cart.id)} />
                                                </Box>
                                            </Box>
                                        )
                                    }
                                    <Box className="mt-10 flex justify-center">
                                        <Button disabled={carts.length === 0} variant="contained" className="!bg-purple-500 w-1/3" onClick={() => setPopup('ordering', 'flex')}><FormattedMessage id="ordering" /></Button>
                                    </Box>
                                </Box>
                        }
                    </>
            }

            {/* Add New Location Popup */}
            <Box id="ordering" sx={{ right: language === 'en' && '0' }} className="w-full h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center">
                <Ordering setCarts={setCarts} carts={carts} onClickCancel={() => setPopup('ordering', 'none')} setSnackBar={setSnackBar} />
            </Box>

            {/* Snackbar Alert */}
            <SnackbarAlert open={openSnackBar} message={message} severity={type} onClose={() => setOpenSnackBar(false)} />
        </>
    );
}

export default Cart;