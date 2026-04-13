import { useContext, useEffect, useState } from "react";
import { useConstants } from "../../hooks/UseConstants";
import Fetch from "../../services/Fetch";
import AuthContext from "../../context/AuthContext";
import { useWaits } from "../../hooks/UseWait";
import { Box, CircularProgress, Typography } from "@mui/material";
import SnackbarAlert from "../../components/SnackBar";
import useSnackBar from "../../hooks/UseSnackBar";
import { FormattedMessage } from "react-intl";
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined';
import SignpostOutlinedIcon from '@mui/icons-material/SignpostOutlined';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import StairsOutlinedIcon from '@mui/icons-material/StairsOutlined';
import AddLocationOutlinedIcon from '@mui/icons-material/AddLocationOutlined';
import AddLocation from "../../popup/AddLocation";
import { usePopups } from "../../hooks/UsePopups";
import UpdateLocation from "../../popup/UpdateLocation";
import DeleteDialog from "../../popup/DeleteDialog";

function Location() {
    const { wait } = useContext(AuthContext);
    const {setPopup} = usePopups();
    const { host, language } = useConstants();
    const [locations, setLocations] = useState([]);
    const [location, setLocation] = useState('');
    const { getWait, setGetWait } = useWaits();
    const { openSnackBar, type, message, setSnackBar, setOpenSnackBar } = useSnackBar();

    const getLocations = async () => {
        let result = await Fetch(host + '/client/locations', 'GET', null);

        if (result.status === 200) {
            setLocations(result.data.data.locations);
        }

        setGetWait(false);
    }

    const locationDetails = async (location) => {
        setLocation(location);
    }

    const deleteLocation = async () => {
        let result = await Fetch(host + `/client/locations/${location.id}`, 'DELETE');

        if (result.status === 200) {
            setLocations(prevLocations => prevLocations.filter((prevLocation) => prevLocation.id !== location.id));

            setSnackBar('success', <FormattedMessage id="deleted_success" />);
        }
    }

    useEffect(() => {
        getLocations();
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
                                <Box className="p-5 grid grid-cols-2 max-sm:grid-cols-1" dir={language === 'en' ? 'ltr' : 'rtl'}>
                                    {
                                        locations.map((location, index) =>
                                            <Box key={index} className="w-4/5 mx-auto mb-5 rounded-lg shadow-md px-3 py-5 flex justify-between items-center cursor-pointer hover:shadow-lg duration-200 max-sm:w-full" onClick={() => {locationDetails(location); setPopup('update', 'flex');}}>
                                                <Box className="flex items-center">
                                                    <LocationOnOutlinedIcon className="text-purple-500" fontSize="large" />
                                                    <Box className="w-fit h-fit ml-5 grid grid-cols-2 gap-x-7 gap-y-5">
                                                        <Box className="flex">
                                                            <LocationCityOutlinedIcon className="text-purple-500" fontSize="medium" />
                                                            <Typography className="w-fit !ml-2" variant="body1">{location.city}</Typography>
                                                        </Box>
                                                        <Box className="flex">
                                                            <SignpostOutlinedIcon className="text-purple-500" fontSize="medium" />
                                                            <Typography className="w-fit !ml-2" variant="body1">{location.street}</Typography>
                                                        </Box>
                                                        <Box className="flex">
                                                            <ApartmentOutlinedIcon className="text-purple-500" fontSize="medium" />
                                                            <Typography className="w-fit !ml-2" variant="body1">{location.building}</Typography>
                                                        </Box>
                                                        <Box className="flex">
                                                            <StairsOutlinedIcon className="text-purple-500" fontSize="medium" />
                                                            <Typography className="w-fit !ml-2" variant="body1">{location.floor}</Typography>
                                                        </Box>
                                                    </Box>
                                                </Box>
                                                <DeleteOutlinedIcon fontSize="large" color="error" className="cursor-pointer" onClick={(e) =>{e.stopPropagation(); locationDetails(location); setPopup('delete', 'flex')}} />
                                            </Box>
                                        )
                                    }
                                    <Box className="fixed bottom-5 right-5 bg-purple-500 w-12 h-12 flex justify-center items-center rounded-full cursor-pointer" onClick={() => setPopup('add', 'flex')}>
                                        <AddLocationOutlinedIcon className="text-white" fontSize="large" />
                                    </Box>
                                </Box>
                        }
                    </>
            }

            {/* Add New Location Popup */}
            <Box id="add" sx={{ right: language === 'en' && '0' }} className="w-full h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center">
                <AddLocation setLocations={setLocations} onClickCancel={() => setPopup('add', 'none')} setSnackBar={setSnackBar} />
            </Box>

            {/* Update Location Popup */}
            <Box id="update" sx={{ right: language === 'en' && '0' }} className="w-full h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center">
                <UpdateLocation location={location} onClickCancel={() => setPopup('update', 'none')} getLocations={getLocations} setSnackBar={setSnackBar} />
            </Box>

            {/* Delete Category Popup */}
            <Box id="delete" sx={{ right: language === 'en' && '0' }} className="w-full h-screen fixed top-0 bg-gray-200 bg-opacity-5 hidden justify-center items-center">
                <DeleteDialog onClickConfirm={deleteLocation} onClickCancel={() => setPopup('delete', 'none')} title={<FormattedMessage id="delete_location_title" />} subtitle={<FormattedMessage id="delete_location_description" />} />
            </Box>

            {/* Snackbar Alert */}
            <SnackbarAlert open={openSnackBar} message={message} severity={type} onClose={() => setOpenSnackBar(false)} />
        </>
    );
}

export default Location;