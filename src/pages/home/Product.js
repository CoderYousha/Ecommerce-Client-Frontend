import { useContext, useEffect, useState } from "react";
import Header from "../../components/Header";
import AuthContext from "../../context/AuthContext";
import { useWaits } from "../../hooks/UseWait";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useConstants } from "../../hooks/UseConstants";
import Fetch from "../../services/Fetch";
import { useParams } from "react-router-dom";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined';
import { FormattedMessage } from "react-intl";
import SnackbarAlert from "../../components/SnackBar";
import useSnackBar from "../../hooks/UseSnackBar";

function Product() {
    const { host, language } = useConstants();
    const { wait } = useContext(AuthContext);
    const { openSnackBar, type, message, setSnackBar, setOpenSnackBar } = useSnackBar();
    const { getWait, setGetWait, sendWait, setSendWait } = useWaits();
    const [product, setProduct] = useState('');
    const [count, setCount] = useState(1);
    const param = useParams();

    const getProduct = async () => {
        let result = await Fetch(host + `/api/products/${param.id}`, 'GET', null);

        if (result.status === 200) {
            setProduct(result.data.data.product);
        }

        setGetWait(false);
    }

    const changeImage = (path) => {
        document.getElementById('main-image').style.display = 'none';
        document.getElementById('main-image').setAttribute('src', path);

        setTimeout(() => {
            document.getElementById('main-image').style.display = 'block';
        }, 0.1)
    }

    const changeCount = (operation) => {
        if (operation === '+') {
            setCount(count + 1);
        } else {
            if (count > 1) {
                setCount(count - 1);
            }
        }
    }

    const addToCart = async () => {
        setSendWait(true);

        const formData = new FormData();

        formData.append('product_id', param.id);
        formData.append('amount', count);

        let result = await Fetch(host + '/client/carts', 'POST', formData);

        if (result.status === 201) {
            setSnackBar('success', <FormattedMessage id="added_success" />);
            setCount(1);
        } else if (result.status === 200) {
            setSnackBar('success', <FormattedMessage id="updated_success" />);
            setCount(1);
        }

        setSendWait(false);
    }

    useEffect(() => {
        getProduct();
    }, [])

    return (
        <>
            {
                wait ?
                    <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                        <CircularProgress className="!text-purple-500" size={70} />
                    </Box>
                    :
                    <>
                        <Header />
                        {
                            getWait ?
                                <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                                    <CircularProgress className="!text-purple-500" size={70} />
                                </Box>
                                :
                                <Box className="p-5">
                                    <Box className="float-left">
                                        <Box className="h-[500px] overflow-y-scroll w-fit float-left none-view-scroll mr-3 cursor-pointer max-sm:flex max-sm:overflow-x-scroll max-sm:h-fit">
                                            {
                                                product.images?.map((image, index) =>
                                                    <img key={index} onClick={() => changeImage(host + `/${image.image}`)} src={host + `/${image.image}`} className="w-14 h-14 mb-3 rounded-full max-sm:mr-3" />
                                                )
                                            }
                                        </Box>
                                        <img id="main-image" src={host + `/${product.images[0].image}`} className="w-[500px] h-[500px]" />
                                    </Box>
                                    <Box className="float-left ml-10 max-sm:ml-0 max-sm:w-full">
                                        <Typography fontWeight={800} variant="h3">{language === 'en' ? product.name_en : product.name_ar}</Typography>
                                        <Typography fontWeight={500} variant="body1" className="!mt-5">{language === 'en' ? product.description_en : product.description_ar}</Typography>
                                        <Typography fontWeight={800} variant="h4" className="!mt-5" color="success">{product.price}$</Typography>
                                        <Box className="full flex justify-between mt-10 max-sm:">
                                            <RemoveCircleOutlinedIcon className="text-purple-500 cursor-pointer" onClick={() => changeCount('-')} />
                                            {count}
                                            <AddCircleIcon className="text-purple-500 cursor-pointer" onClick={() => changeCount('+')} />
                                        </Box>
                                        <Button disabled={sendWait} onClick={addToCart} variant="contained" className="!bg-purple-600 !mt-10 w-full">
                                            {
                                                sendWait ?
                                                    <CircularProgress className="!text-white" size={30} />
                                                    :
                                                    <FormattedMessage id="add_cart" />
                                            }
                                        </Button>
                                    </Box>
                                </Box>
                        }
                    </>
            }

            {/* Snackbar Alert */}
            <SnackbarAlert open={openSnackBar} message={message} severity={type} onClose={() => setOpenSnackBar(false)} />
        </>
    );
}

export default Product;