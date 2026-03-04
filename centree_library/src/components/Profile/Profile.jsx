import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { Button, Container, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import Grid from '@mui/material/Grid2';

function Profile() {
    const dispatch = useDispatch();
    const { postValue } = useSelector((state) => state.posts);

    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    const users = postValue?.data
    // console.log(users)

    let needuser = Array.isArray(users) && users.find(user => user?.userid === window.sessionStorage.getItem("token_user"));
    // console.log(needuser);

    return (
        <Box py={5}>
            <Box sx={{ display: "flex", justifyContent: "center" }}>
                <Box px={5} borderRadius={5} sx={{ width: '60%', backgroundColor: 'grey' }}>
                    <Typography variant="h4" align="center" mt={5} mb={0}>
                        My Profile
                    </Typography>
                    <Container>
                        <Grid container justifyContent="center" alignItems="center" spacing={5} py={5}>
                            <Grid size={{ xs: 12, sm: 4 }} borderRadius={5} sx={{ height: '40vh' }}>
                                <Box sx={{ height: '100%' }}>
                                    <img
                                        src={Array.isArray(needuser?.profimg) ? needuser.profimg[0]?.url : ""}
                                        alt=""
                                        style={{ height: '100%', width: '100%', borderRadius: '50%' }}
                                    />
                                </Box>
                            </Grid>
                            <Grid size={{ x: 12, sm: 6 }}>
                                <Box mb={4}> 
                                    <Typography variant="body1" className="fs-5 mb-0">
                                        <strong>Name:</strong> {needuser?.fname} {needuser?.lname}
                                    </Typography>
                                    <Typography variant="body1" className="fs-5 mb-0">
                                        <strong>Email:</strong> {needuser?.mail}
                                    </Typography>
                                    <Typography variant="body1" className="fs-5 mb-0">
                                        <strong>Username:</strong> {needuser?.userid}
                                    </Typography>
                                </Box>
                                <Box display="flex" justifyContent="center">
                                    <Button as={Link} to={`/editprofile/${needuser?._id}`} sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "2% 4%", fontFamily: "nunitoSans, sans-serif" }}>Edit Profile</Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>
            </Box>
        </Box>
    );
}

export default Profile;