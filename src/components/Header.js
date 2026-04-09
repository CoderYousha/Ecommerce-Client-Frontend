import { Box, Typography } from "@mui/material";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { FormattedMessage, useIntl } from "react-intl";
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

function Header (){
    const intl = useIntl();

    return (
        <Box className='flex justify-between w-full px-10 py-5'>
            <Typography variant="h4" fontWeight={800} className="text-purple-500">Ecommerce</Typography>
            <Box className='flex justify-between w-3/5'>
                <Box className='flex items-center w-3/5 relative'>
                    <input className="w-full py-3 indent-11 rounded-lg bg-purple-100 outline-none" placeholder={intl.formatMessage({id: "search_product"})}/>
                    <SearchOutlinedIcon className="absolute left-3 top-1/2 -translate-y-1/2 !text-purple-700"/>
                </Box>
                <Box className='flex items-center cursor-pointer'>
                    <PersonOutlinedIcon fontSize="medium" className="!text-purple-500"/>
                    <Typography variant="body1" className="text-purple-500 !ml-1">Ahmad Ahmad</Typography>
                </Box>
                <Box className='flex items-center cursor-pointer'>
                    <ShoppingCartOutlinedIcon className="!text-purple-500"/>
                    <Typography variant="body2" className="text-purple-500 !ml-1"><FormattedMessage id="cart"/></Typography>
                </Box>
            </Box>
        </Box>
    );
}

export default Header;