import { Box, Button, Checkbox, CircularProgress, Divider, TextField, Typography, useTheme } from "@mui/material";
import { FormattedMessage } from "react-intl";
import { useConstants } from "../hooks/UseConstants";
import { useWaits } from "../hooks/UseWait";
import CloseIcon from '@mui/icons-material/Close';
import Fetch from "../services/Fetch";
import { useLocation } from "../hooks/UseLocation";
import { buildLocationFormData } from "../helper/LocationFormData";
import { useEffect } from "react";

function UpdateLocation({ onClickCancel, setSnackBar, location, getLocations }) {
    const theme = useTheme();
    const { host, language } = useConstants();
    const { sendWait, setSendWait } = useWaits();
    const { city, setCity, street, setStreet, floor, setFloor, building, setBuilding } = useLocation();

    const updateLocation = async () => {
        setSendWait(true);
        const formData = buildLocationFormData({
            city: city,
            street: street,
            building: building,
            floor: floor,
        });

        let result = await Fetch(host + `/client/locations/${location.id}`, 'POST', formData);

        if (result.status === 200) {
            setSnackBar('success', <FormattedMessage id="added_success" />);
            await getLocations();
            onClickCancel();
        } else if (result.status === 422) {
            setSnackBar('error', result.data.errors[0]);
        } else if (result.status === 400) {
            setSnackBar('error', result.data.error);
        }

        setSendWait(false);
    }

    const resetValue = () => {
        setCity(location.city);
        setStreet(location.street);
        setBuilding(location.building);
        setFloor(location.floor);
    }

    useEffect(() => {
        if(location)
            resetValue();
    }, [location]);

    return (
        <Box sx={{ backgroundColor: theme.palette.background.paper }} className="shadow-lg w-3/5 h-fit rounded-3xl px-4 py-5 overflow-y-scroll none-view-scroll max-sm:w-4/5 max-sm:translate-x-0 max-sm:left-0 relative max-sm:overflow-y-scroll" dir={language === 'en' ? 'ltr' : "rtl"}>
            <Typography variant="h5" className="!font-semibold max-sm:!text-xl">
                <FormattedMessage id='add_location' />
            </Typography>
            <CloseIcon onClick={() => { resetValue(); onClickCancel(); }} className="text-gray-700 cursor-pointer absolute top-5 left-5" fontSize="large" sx={{ left: language === 'en' && '90%' }}></CloseIcon>
            <Divider className="!my-5" />
            <Box>
                <Box className='flex justify-between mt-16 max-sm:flex-col'>
                    <TextField variant="outlined" label={<FormattedMessage id="city" />} className="w-2/5 max-sm:w-full" value={city} onChange={(e) => setCity(e.target.value)} />
                    <TextField variant="outlined" label={<FormattedMessage id="street" />} className="w-2/5 max-sm:w-full max-sm:!mt-3" value={street} onChange={(e) => setStreet(e.target.value)} />
                </Box>
                <Box className='flex justify-between mt-16 max-sm:flex-col'>
                    <TextField variant="outlined" label={<FormattedMessage id="building" />} className="w-2/5 max-sm:w-full" value={building} onChange={(e) => setBuilding(e.target.value)} />
                    <TextField variant="outlined" label={<FormattedMessage id="floor" />} className="w-2/5 max-sm:w-full max-sm:!mt-3" value={floor} onChange={(e) => setFloor(e.target.value)} />
                </Box>
                <Box className='mx-auto w-1/3 mt-10 max-sm:w-full'>
                    <Button onClick={updateLocation} variant='outlined' className='!rounded-full w-full !border-green-500 !bg-green-500 !text-white hover:!bg-white hover:!text-green-500'>
                        {
                            sendWait ?
                                <CircularProgress size={20} className="" color="white" />
                                :
                                <FormattedMessage id="update" />
                        }
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default UpdateLocation;