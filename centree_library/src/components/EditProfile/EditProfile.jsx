import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { editUsers, getUsers } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';

function EditProfile() {
    let navigate = useNavigate();
    const { profid } = useParams();
    const dispatch = useDispatch();
    const { postValue } = useSelector((state) => state.posts);

    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    const users = postValue.data
    // Array.isArray(users) && console.log(users)

    let needuser = Array.isArray(users) && users.find(user => user?._id === profid);
    // console.log(needuser);

    const [ip, setIp] = useState(null);
    const [image, setImage] = useState();

    useEffect(() => {
        if (Array.isArray(users)) {
            const foundUser = users.find(user => user?._id === profid);
            if (foundUser) {
                setIp(foundUser);
                // console.log(foundUser)
            }
        }
    }, [postValue, profid]);

    // console.log(ip)

    const changeHandler = (event) => {
        const { name, value } = event.target;
        setIp({ ...ip, [name]: value });
    };

    const handleImage = (file) => {
        const fileReader = new FileReader();
        fileReader.addEventListener('load', () => {
            setImage(fileReader.result);
        });
        fileReader.readAsDataURL(file);
    };

    const submitHandler = (event) => {
        event.preventDefault();
        const posted = {
            id: profid,
            fname: ip?.fname,
            lname: ip?.lname,
            mail: ip?.mail,
            userid: ip?.userid,
            pwd: ip?.pwd,
            profimg: image ? image : "",
        };
        dispatch(editUsers(posted)).then((res) => {
             if (res?.payload?.message === "User updated successfully") {
                alert(res.payload.message);
                navigate("/profile");
                // console.log('Submitted Data:', posted, image);
            }
            else {
                alert(res.payload.message);
            }
        });
    };

    return (
        <Container maxWidth="sm">
            <Box component="form" onSubmit={submitHandler} sx={{ p: "6vh 0" }}>
                <Typography variant="h3" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bolder", mb: 3, textAlign: "center" }}>
                    Edit Profile
                </Typography>
                <TextField
                    fullWidth
                    label="First Name"
                    variant="outlined"
                    margin="normal"
                    id="firstname"
                    name="fname"
                    value={ip?.fname}
                    onChange={changeHandler}
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    fullWidth
                    label="Last Name"
                    variant="outlined"
                    margin="normal"
                    id="lastname"
                    name="lname"
                    value={ip?.lname}
                    onChange={changeHandler}
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    fullWidth
                    label="Email"
                    variant="outlined"
                    margin="normal"
                    id="email"
                    name="mail"
                    value={ip?.mail}
                    onChange={changeHandler}
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    fullWidth
                    label="UserId"
                    variant="outlined"
                    margin="normal"
                    id="user-id"
                    name="userid"
                    value={ip?.userid}
                    onChange={changeHandler}
                    InputLabelProps={{ shrink: true }}
                />
                <Button
                    component="label"
                    sx={{ mt: 2 }}
                >
                    <input
                        type="file"
                        onChange={(event) => handleImage(event.target.files[0])}
                    />
                </Button>
                <br />
                <Box
                                    component="img"
                                    src={Array.isArray(ip?.profimg) ? ip?.profimg[0]?.url : ""}
                                    alt="Profile"
                                    sx={{
                                        width: "250px",
                                        height: "300px",
                                        objectFit: "cover",
                                        mt: 2
                                    }}
                                />
                <br />
                <Button type="submit" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 5%", fontFamily: "nunitoSans, sans-serif", mt: 2 }}>Update</Button>
            </Box>
        </Container>
    );
}

export default EditProfile;