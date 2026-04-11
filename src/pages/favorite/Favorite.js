import { useContext, useEffect, useRef, useState } from "react";
import Header from "../../components/Header";
import { useConstants } from "../../hooks/UseConstants";
import Fetch from "../../services/Fetch";
import { Box, CircularProgress, Divider, Pagination, Stack, Typography } from "@mui/material";
import { useWaits } from "../../hooks/UseWait";
import AuthContext from "../../context/AuthContext";
import ArrowBackIosOutlinedIcon from '@mui/icons-material/ArrowBackIosOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteOutlined';
import { useSearch } from "../../hooks/UseSearch";
import SnackbarAlert from "../../components/SnackBar";
import useSnackBar from "../../hooks/UseSnackBar";
import { FormattedMessage } from "react-intl";

function Favorite() {
    const { wait } = useContext(AuthContext);
    const { language, host } = useConstants();
    const [categories, setCategories] = useState([]);
    const [categoryPage, setCategoryPage] = useState(1);
    const [categoryTotalPages, setCategoryTotalPages] = useState(1);
    const [products, setProducts] = useState([]);
    const [productPage, setProductPage] = useState(1);
    const [productTotalPages, setProductTotalPages] = useState(1);
    const [categoryId, setCategoryId] = useState('');
    const scrollRef = useRef(null);
    const { getWait, setGetWait } = useWaits();
    const { search, setSearch } = useSearch();
    const { openSnackBar, type, message, setSnackBar, setOpenSnackBar } = useSnackBar();

    const getCategories = async () => {
        let result = await Fetch(host + `/api/categories?page=${categoryPage}`, 'GET');

        if (result.status === 200) {
            if (categoryPage === 1) {
                setCategories(result.data.data.categories);
                setCategoryTotalPages(result.data.data.pagination.last_page);
            } else {
                setCategories(prevCategories => [...prevCategories, ...result.data.data.categories]);
            }
        }
    }

    const getProducts = async () => {
        let result = await Fetch(host + `/client/favorites?page=${productPage}&category_id=${categoryId}&search=${search}`, 'GET');

        if (result.status === 200) {
            setProducts(result.data.data.products);
            setProductPage(result.data.data.pagination.current_page);
            setProductTotalPages(result.data.data.pagination.last_page);
        }
    }

    const RemoveFromFavorite = async (product) => {
        let result = await Fetch(host + `/client/favorites/${product.id}`, 'POST', null);

        if (result.status === 200) {
            setSnackBar('success', <FormattedMessage id='removed_favorite' />)
            setProducts((prevProducts) => prevProducts.filter(prevProduct => prevProduct.id !== product.id));
        }
    }

    useEffect(() => {
        const sync = async () => {
            await getCategories();
            await getProducts();
            setGetWait(false);
        }

        sync();
    }, []);

    useEffect(() => {
        getCategories();
    }, [categoryPage]);

    useEffect(() => {
        getProducts();
    }, [productPage, categoryId, search]);

    return (
        <>
            {
                getWait ?
                    <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                        <CircularProgress className="!text-purple-500" size={70} />
                    </Box>
                    :
                    <Box>
                        <Box className='grid grid-cols-4 justify-items-center gap-2 p-5 max-sm:grid-cols-2'>
                            {
                                products.map((product, index) =>
                                    <Box key={index} className="w-1/2 h-60 rounded-xl overflow-hidden shadow-lg relative">
                                        <Box className='absolute top-0 right-0 bg-purple-500 p-2 rounded-es-lg cursor-pointer' onClick={() => RemoveFromFavorite(product)}>
                                            {
                                                product.is_favorite ?
                                                    <FavoriteOutlinedIcon className="text-white" />
                                                    :
                                                    <FavoriteBorderOutlinedIcon className="text-white" />
                                            }
                                        </Box>
                                        <Box className="bg-gray-100">
                                            <img src={host + `/${product?.images[0].image}`} className="w-full h-40" />
                                        </Box>
                                        <Typography className="p-2" variant="body1" fontWeight={800}>{language === 'en' ? product.name_en : product.name_ar}</Typography>
                                        <Divider />
                                        <Typography className="p-2" variant="body2" fontWeight={800} color="success">{product.price}</Typography>
                                    </Box>
                                )
                            }
                        </Box>
                        <Stack className="!flex !justify-center text-center">
                            <Pagination className="w-fit mx-auto" count={productTotalPages} onChange={(e, page) => alert(page)} color="secondary" />
                        </Stack>
                    </Box>
            }

            {/* Snackbar Alert */}
            <SnackbarAlert open={openSnackBar} message={message} severity={type} onClose={() => setOpenSnackBar(false)} />
        </>
    );
}

export default Favorite;