import Divider from '@mui/material/Divider';
import Background from '../../images/login/background.png';
import { Typography, Box, Button, CircularProgress } from '@mui/material';
import useSnackBar from '../../hooks/UseSnackBar';
import SnackbarAlert from "../../components/SnackBar";
import { useLogin } from '../../hooks/UseLogin';
import { useConstants } from '../../hooks/UseConstants';
import Fetch from '../../services/Fetch';
import { useNavigate } from 'react-router-dom';
import { useWaits } from '../../hooks/UseWait';
import CheckLogin from '../../services/CheckLogin';
import { useEffect, useState } from 'react';
import { useRegister } from '../../hooks/UseRegister';
import PhoneInput from 'react-phone-input-2';
import VerificationInput from 'react-verification-input';
import { buildRegisterFormData } from '../../helper/RegisterFormData';

function Register() {
    const { host } = useConstants();
    const { openSnackBar, type, message, setOpenSnackBar, setSnackBar } = useSnackBar();
    const { email, setEmail, password, setPassword, fullName, setFullName, passwordConfirmation, setPasswordConfirmation, image, setImage, phone, setPhone, whatsappPhone, setWhatsappPhone } = useRegister();
    const { getWait, setGetWait, sendWait, setSendWait } = useWaits();
    const [openCodeSection, setOpenCodeSection] = useState(false);
    const navigate = useNavigate();

    const handlePhone = (value, country, e, formattedValue) => {
        setPhone(value);
    };

    const handleWhatsapp = (value, country, e, formattedValue) => {
        setWhatsappPhone(value);
    };

    {/* Check Login Function */ }
    const checkLogin = async () => {
        let result = await CheckLogin(host);
        if (result) {
            navigate('/employees');
        } else {
            setGetWait(false);
        }
    }

    const register = async () => {
        setSendWait(true);

        const formData = buildRegisterFormData({
            fullName: fullName,
            email: email,
            phone: phone,
            whatsappPhone: whatsappPhone,
            password: password,
            passwordConfirmation: passwordConfirmation,
        });

        let result = await Fetch(host + '/api/register', 'POST', formData);

        if (result.status === 201) {
            localStorage.setItem('verify_token', result.data.data);
            setOpenCodeSection(true);
        } else if (result.status === 400) {
            setSnackBar('error', result.data.error)
        } else if (result.status === 422) {
            setSnackBar('error', result.data.errors[0]);
        }

        setSendWait(false);
    }

    const checkRegisterVerify = async (code) => {
        const formData = new FormData();
        formData.append('code', code);

        let result = await Fetch(host + '/api/register-verify', 'POST', formData, localStorage.getItem('verify_token'));

        if(result.status === 201){
            localStorage.removeItem('verify_token');
            localStorage.setItem('token', result.data.data.token);
            navigate('/profile');
        }else {
            setSnackBar('error', 'Incorrect Code');
        }
    }

    useEffect(() => {
        checkLogin();
    }, [])

    return (
        <>
            {
                getWait ?
                    <Box className="w-full h-screen relative flex justify-center items-center">
                        <CircularProgress size={70} className='!text-purple-500' />
                    </Box>
                    :
                    <Box>
                        <Box className="h-screen w-2/5 bg-purple-400 float-right relative max-sm:hidden">
                            <img src={Background} className='absolute -left-32 bottom-10' />
                        </Box>
                        <Divider className='text-black w-full absolute bottom-10  !border-purple-600 max-sm:hidden' />
                        {
                            !openCodeSection &&
                            <Box className='w-3/5 h-screen flex justify-center items-center max-sm:w-full'>
                                <Box className='w-2/3 rounded-xl shadow-lg px-5 py-5 max-sm:w-4/5'>
                                    <Typography variant='h5' className='text-purple-600 !mt-3' fontWeight={700}>Watten</Typography>
                                    <Typography variant='h3' className='!my-3' fontWeight={700}>Sign up</Typography>
                                    <Typography variant='body1'>Full Name</Typography>
                                    <input onChange={(e) => setFullName(e.target.value)} type='text' className='w-full py-2 rounded-lg indent-2 outline-none bg-purple-100' />
                                    <Typography className='!mt-3' variant='body1'>Email</Typography>
                                    <input onChange={(e) => setEmail(e.target.value)} type='text' className='w-full py-2 rounded-lg indent-2 outline-none bg-purple-100' />
                                    <Typography variant='body1' className='!mt-3'>Password</Typography>
                                    <input onChange={(e) => setPassword(e.target.value)} type='password' className='w-full py-2 rounded-lg indent-2 outline-none bg-purple-100' />
                                    <Typography variant='body1' className='!mt-3'>Password Confirmation</Typography>
                                    <input onChange={(e) => setPasswordConfirmation(e.target.value)} type='password' className='w-full py-2 rounded-lg indent-2 outline-none bg-purple-100' />
                                    <Box className='flex justify-between max-sm:flex-col'>
                                        <Box dir="ltr" className="w-2/5 h-14 mt-5 max-sm:h-12 max-sm:w-full">
                                            <Typography variant="body2" className="!mb-2">Phone</Typography>
                                            <PhoneInput value={phone} onChange={handlePhone} country={'us'} containerStyle={{ width: "100%" }} inputStyle={{
                                                width: '100%',
                                                height: "100%"
                                            }} />
                                        </Box>
                                        <Box dir="ltr" className="w-2/5 h-14 mt-5 max-sm:h-12 max-sm:w-full max-sm:!mt-10">
                                            <Typography variant="body2" className="!mb-2">Whatsapp Phone</Typography>
                                            <PhoneInput value={whatsappPhone} onChange={handleWhatsapp} country={'us'} containerStyle={{ width: "100%" }} inputStyle={{
                                                width: '100%',
                                                height: "100%"
                                            }} />
                                        </Box>
                                    </Box>
                                    <Typography onClick={() => navigate('/login')} variant='body1' className='!mt-10 !mb-2 cursor-pointer text-gray-600 hover:text-purple-500'>I already have an account?</Typography>
                                    <Box className='mx-auto w-fit'>
                                        <Button onClick={register} variant='outlined' className='!rounded-full w-32 !border-green-500 !bg-green-500 !text-white hover:!bg-white hover:!text-green-500'>
                                            {
                                                sendWait ?
                                                    <CircularProgress size={20} className="" color="white" />
                                                    :
                                                    'SIGN UP'
                                            }
                                        </Button>
                                    </Box>
                                </Box>
                            </Box>
                        }

                        {
                            openCodeSection &&
                            <Box className='w-1/2 h-screen flex justify-center items-center max-sm:w-full'>
                                <Box className='w-2/3 rounded-xl shadow-lg px-5 py-5 max-sm:w-4/5'>
                                    <Typography variant='h5' className='text-purple-600 !mt-5' fontWeight={700}>Watten</Typography>
                                    <Typography variant='h3' className='!my-5' fontWeight={700}>Finishing Registeration</Typography>

                                    <Box className=''>
                                        <Typography variant='body1'>Verification Code</Typography>
                                        <Box className='mx-auto w-fit my-5'>
                                            <VerificationInput
                                                autoFocus
                                                passwordChar="*"
                                                passwordMode
                                                classNames={{
                                                    character: "character",
                                                    characterInactive: "character--inactive",
                                                    characterSelected: "character--selected",
                                                    characterFilled: "character--filled",
                                                }}
                                            onComplete={(value) => checkRegisterVerify(value)}
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                        }
                    </Box>
            }

            {/* Snackbar Alert */}
            <SnackbarAlert open={openSnackBar} message={message} severity={type} onClose={() => setOpenSnackBar(false)} />
        </>
    );
}

export default Register;