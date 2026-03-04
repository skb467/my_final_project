import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Link } from '@mui/material';
import { Facebook, Twitter, Instagram, YouTube } from '@mui/icons-material';
import Grid from '@mui/material/Grid2'
import { useDispatch } from 'react-redux';
import { postFeedBack } from '../../Redux/Slice/AuthSlice/AuthSlice';

const Contact = () => {
    const dispatch = useDispatch();
    const [ip, setIp] = useState({
        fbname: '',
        fbmail: '',
        fbphone: '',
        fbsub: '',
        fbmessage: '',
        errors: {
            fbname: '',
            fbmail: '',
            fbphone: '',
            fbsub: '',
            fbmessage: ''
        }
    });

    const emailReg = RegExp('^([a-z0-9.-]+)@([a-z]{4,12}).([a-z.]{2,20})$')

    const changeHandler = (event) => {
        const { name, value } = event.target;
        let err = { ...ip.errors };
        {
            switch (name) {
                case "fbname": err.fbname = value.length < 1 ? "*required filled" : (value.length < 3 ? "*minimum 3 characters required" : "");
                    break;
                case "fbmail": err.fbmail = value.length < 1 ? "*required filled" : (value.length < 10 ? "minimum 10 characters required" : ((!emailReg.test(value)) ? "Wrong Pattern" : ""));
                    break;
                case "fbphone": err.fbphone = value.length < 1 ? "*required filled" : (value.length < 10 ? "*minimum 10 characters required" : "");
                    break;
                case "fbsub": err.fbsub = value.length < 1 ? "*required filled" : "";
                    break;
                case "fbmessage": err.fbmessage = value.length < 1 ? "*required filled" : "";
                    break;
                default: console.log("")
            }
        }
        setIp({ ...ip, [name]: value, errors: err });
    };

    const submitHandler = (event) => {
        event.preventDefault()
        if (ip.fbname.length !== 0 && ip.fbmail.length !== 0 && ip.fbphone.length !== 0 && ip.fbsub.length !== 0 && ip.fbmessage.length !== 0 && ip.errors.fbname.length === 0 && ip.errors.fbmail.length === 0 && ip.errors.fbphone.length === 0 && ip.errors.fbsub.length === 0 && ip.errors.fbmessage.length === 0) {
            const posted = {
                fbname: ip.fbname,
                fbmail: ip.fbmail,
                fbphone: ip.fbphone,
                fbsub: ip.fbsub,
                fbmessage: ip.fbmessage
            };
            dispatch(postFeedBack(posted)).then((res) => {
                alert(res.payload.message);
                console.log('Submitted Data:', ip);

            })
        }
        else {
            alert("Fill the form properly")
        }
    };
    return (
        <Container>
            <Grid container>
                <Grid size={{ md: 8, sm: 12 }}>
                    <Box component="form" onSubmit={submitHandler} p={4} borderRadius={3}>
                        <Typography variant="h4" fontWeight="bold" mb={4}>Connect with Us</Typography>
                        <Grid container spacing={4} mb={4}>
                            <Grid size={{ sm: 6, xs: 12 }}>
                                <TextField fullWidth placeholder="Name" variant="outlined" name="fbname" onChange={changeHandler} />
                                {
                                    ip.errors.fbname.length > 0 ? <p className="text-end text-danger">{ip.errors.fbname}</p> : ""
                                }
                            </Grid>
                            <Grid size={{ sm: 6, xs: 12 }}>
                                <TextField fullWidth placeholder="Email" variant="outlined" name="fbmail" onChange={changeHandler} />
                                {
                                    ip.errors.fbmail.length > 0 ? <p className="text-end text-danger">{ip.errors.fbmail}</p> : ""
                                }
                            </Grid>
                        </Grid>
                        <Grid container spacing={4} mb={4}>
                            <Grid size={{ sm: 6, xs: 12 }}>
                                <TextField fullWidth placeholder="Phone" variant="outlined" name="fbphone" onChange={changeHandler} />
                                {
                                    ip.errors.fbphone.length > 0 ? <p className="text-end text-danger">{ip.errors.fbphone}</p> : ""
                                }
                            </Grid>
                            <Grid size={{ sm: 6, xs: 12 }}>
                                <TextField fullWidth placeholder="Subject" variant="outlined" name="fbsub" onChange={changeHandler} />
                                {
                                    ip.errors.fbsub.length > 0 ? <p className="text-end text-danger">{ip.errors.fbsub}</p> : ""
                                }
                            </Grid>
                        </Grid>
                        <TextField
                            fullWidth
                            multiline
                            rows={7}
                            placeholder="Your Message"
                            variant="outlined"
                            sx={{ marginBottom: "20px" }}
                            name="fbmessage"
                            onChange={changeHandler}
                        />
                        {
                            ip.errors.fbmessage.length > 0 ? <p className="text-end text-danger">{ip.errors.fbmessage}</p> : ""
                        }
                        <Button type="submit" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 2%", fontFamily: "nunitoSans, sans-serif" }}>Submit</Button>
                    </Box>
                </Grid>
                <Grid size={{ md: 4, sm: 12 }}>
                    <Box p={4} bgcolor="white" borderRadius={3}>
                        <Typography variant="h4" fontWeight="bold" mb={3}>Get in Touch</Typography>
                        <Typography variant="h6" mb={1}>Regd Office Address</Typography>
                        <Typography mb={5}>Eco Intelligent Park, 7th Floor, Block- EM, Plot-9, Sector-V, Saltlake City, Kolkata - 700091</Typography>
                        <Typography variant="h6" mb={1}>Phone</Typography>
                        <Typography mb={5}>1800 419 9397</Typography>
                        <Typography variant="h6" mb={1}>E-mail</Typography>
                        <Typography mb={5}>
                            <Link href="mailto:blrealtyindia@gmail.com">info@webskittersacademy.in</Link>
                        </Typography>
                        <Typography variant="h6" mb={1}>Follow Us</Typography>
                        <Box display="flex" justifyContent="space-between">
                            <Link href="#">
                                <Facebook fontSize="large" />
                            </Link>
                            <Link href="#">
                                <Twitter fontSize="large" />
                            </Link>
                            <Link href="#">
                                <Instagram fontSize="large" />
                            </Link>
                            <Link href="#">
                                <YouTube fontSize="large" />
                            </Link>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Contact