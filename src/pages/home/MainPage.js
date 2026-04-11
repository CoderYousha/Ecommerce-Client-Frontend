import { useContext, useEffect, useRef, useState } from "react";
import Header from "../../components/Header";
import { useConstants } from "../../hooks/UseConstants";
import Fetch from "../../services/Fetch";
import { Box, CircularProgress, Divider, Typography } from "@mui/material";
import { useWaits } from "../../hooks/UseWait";
import AuthContext from "../../context/AuthContext";
import ArrowBackIosOutlinedIcon from '@mui/icons-material/ArrowBackIosOutlined';
import ArrowForwardIosOutlinedIcon from '@mui/icons-material/ArrowForwardIosOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteOutlined';
import { useSearch } from "../../hooks/UseSearch";

function MainPage() {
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

    const handleScrollRight = () => {
        if (scrollRef.current) {
            const el = scrollRef.current;
            const atRight = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
            el.scrollBy({
                left: 100, behavior: "smooth",
            });
            if (atRight && categoryPage < categoryTotalPages) {
                setCategoryPage(categoryPage + 1);
            }
        }
    };
    const handleScrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: -100, behavior: "smooth",
            });
        }
    };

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
        let result = await Fetch(host + `/api/products?page=${productPage}&category_id=${categoryId}&search=${search}`, 'GET');

        if (result.status === 200) {
            setProducts(result.data.data.products);
            setProductPage(result.data.data.pagination.current_page);
            setProductTotalPages(result.data.data.pagination.last_page);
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
                wait ?
                    <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                        <CircularProgress className="!text-purple-500" size={70} />
                    </Box>
                    :
                    <>
                        <Header setSearch={setSearch} />
                        {
                            getWait ?
                                <Box className="w-full h-screen relative flex justify-center items-center" sx={{ float: language === 'en' && 'right' }}>
                                    <CircularProgress className="!text-purple-500" size={70} />
                                </Box>
                                :
                                <Box>
                                    <Box ref={scrollRef} className="w-full overflow-x-scroll none-view-scroll  px-10 py-4 relative flex">
                                        <Box className='fixed right-3 cursor-pointer max-sm:hidden' onClick={() => handleScrollRight()}>
                                            <ArrowForwardIosOutlinedIcon />
                                        </Box>
                                        <Box className='fixed left-3 cursor-pointer max-sm:hidden' onClick={() => handleScrollLeft()}>
                                            <ArrowBackIosOutlinedIcon />
                                        </Box>
                                        {
                                            categories.map((category, index) =>
                                                <Box onClick={() => { category.id === categoryId ? setCategoryId('') : setCategoryId(category.id) }} key={index} className='cursor-pointer border border-purple-500 text-purple-500 rounded-full px-2 py-1 mr-5' sx={{ backgroundColor: categoryId == category.id ? '#a855f7' : 'white', color: categoryId == category.id ? 'white' : '#a855f7' }}>
                                                    {language === 'en' ? category.name_en : category.name_ar}
                                                </Box>
                                            )
                                        }
                                    </Box>
                                    <Divider />
                                    <Box className='grid grid-cols-4 gap-2 p-5 max-sm:grid-cols-2'>
                                        {
                                            products.map((product, index) =>
                                                <Box key={index} className="w-1/2 h-60 rounded-xl overflow-hidden shadow-lg relative">
                                                    <Box className='absolute top-0 right-0 bg-purple-500 p-2 rounded-es-lg cursor-pointer'>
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
                                </Box>
                        }
                    </>

            }
        </>
    );
}

export default MainPage;