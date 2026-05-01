import { Box, Button, Checkbox, CircularProgress, Divider, TextField, Typography, useTheme } from "@mui/material";
import { FormattedMessage } from "react-intl";
import { useConstants } from "../hooks/UseConstants";
import { useWaits } from "../hooks/UseWait";
import CloseIcon from '@mui/icons-material/Close';
import Fetch from "../services/Fetch";
import { useLocation } from "../hooks/UseLocation";
import { buildLocationFormData } from "../helper/LocationFormData";
import { useEffect, useState } from "react";

function Ordering({ onClickCancel, setSnackBar, setCarts, carts }) {
    const theme = useTheme();
    const { host, language } = useConstants();
    const { sendWait, setSendWait } = useWaits();
    const [locations, setLocations] = useState([]);
    const [locationId, setLocationId] = useState('');

    const getLocations = async () => {
        let result = await Fetch(host + '/client/locations', 'GET');

        if (result.status === 200) {
            setLocations(result.data.data.locations);
        }
    }

    const ordering = async () => {
        setSendWait(true);

        const formData = new FormData();
        formData.append('location_id', locationId);

        let result = await Fetch(host + '/client/orders', 'POST',formData);

        if(result.status === 201){
            setCarts([]);
            setSnackBar('success', <FormattedMessage id="ordered_success"/>)
            onClickCancel();
        }else if(result.status === 422){
            setSnackBar('error', result.data.errors[0]);
        }

        setSendWait(false);
    }

    const resetValue = () => {
        setLocationId('');
    }

    const calculatingCarts = () => {
        let totalPrice = 0;
        let totalItems = 0;

        carts.forEach(cart => {
            totalPrice += cart.product.price * cart.amount;
            totalItems += cart.amount;
        });

        return {
            totalPrice,
            totalItems
        }
    }

    useEffect(() => {
        getLocations();
    }, []);

    return (
        <Box sx={{ backgroundColor: theme.palette.background.paper }} className="shadow-lg w-3/5 h-fit rounded-3xl px-4 py-5 overflow-y-scroll none-view-scroll max-sm:w-4/5 max-sm:translate-x-0 max-sm:left-0 relative max-sm:overflow-y-scroll" dir={language === 'en' ? 'ltr' : "rtl"}>
            <Typography variant="h5" className="!font-semibold max-sm:!text-xl">
                <FormattedMessage id='ordering' />
            </Typography>
            <CloseIcon onClick={() => { resetValue(); onClickCancel(); }} className="text-gray-700 cursor-pointer absolute top-5 left-5" fontSize="large" sx={{ left: language === 'en' && '90%' }}></CloseIcon>
            <Divider className="!my-5" />
            <Box>
                <Box className='flex justify-between mt-16 max-sm:flex-col'>
                    <TextField variant="outlined" label={<FormattedMessage id="total_items" />} className="w-2/5 max-sm:w-full" value={calculatingCarts().totalItems} aria-readonly/>
                    <TextField variant="outlined" label={<FormattedMessage id="total_price" />} className="w-2/5 max-sm:w-full max-sm:!mt-3" value={calculatingCarts().totalPrice} aria-readonly/>
                </Box>
                <Box className='flex justify-between mt-16 max-sm:flex-col'>
                    <select onChange={(e) => setLocationId(e.target.value)} value={locationId} className="w-full bg-gray-100 rounded-lg py-2 px-1 outline-none">
                        <option value='' disabled><FormattedMessage id="location" /></option>
                        {
                            locations.map((location, index) =>
                                <option key={index} value={location.id}>{location.city + ',' + location.street + ',' + location.building + ',' + location.floor}</option>
                            )
                        }
                    </select>
                </Box>
                <Box className='mx-auto w-1/3 mt-10 max-sm:w-full'>
                    <Button onClick={ordering} variant='outlined' className='!rounded-full w-full !border-green-500 !bg-green-500 !text-white hover:!bg-white hover:!text-green-500'>
                        {
                            sendWait ?
                                <CircularProgress size={20} className="" color="white" />
                                :
                                <FormattedMessage id="ordering" />
                        }
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default Ordering;