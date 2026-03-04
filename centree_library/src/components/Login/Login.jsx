import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers, loginUsers } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { Link, useNavigate } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import axiosInstance from '../../api/axiosInstance/axiosInstance';

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const { postValue } = useSelector(state => state.posts);

  // useEffect(() => {
  //   dispatch(getUsers());
  // }, [dispatch]);

  const [ip, setIp] = useState({ userid: '', pwd: '' });

  function changeHandler(event) {
    const { name, value } = event.target;
    setIp({ ...ip, [name]: value });
  }

  function submitHandler(event) {
    event.preventDefault();
    const posted = {
      userid: ip.userid,
      pwd: ip.pwd
    }
    dispatch(loginUsers(posted)).then((res) => {
      if (res.payload?.message === "User logged in successfully") {
        const today = new Date()
        const subscribedTill = new Date(res.payload.user.subscribedTill)
        // console.log(res.payload)
        window.sessionStorage.setItem('token_email', res.payload.user.mail);
        window.sessionStorage.setItem('token_user', res.payload.user.userid);
        window.sessionStorage.setItem('token_id', res.payload.user._id);
        window.sessionStorage.setItem("maintoken", res.payload.token)
        if (res.payload.user.subscribedTill === null) {
          window.sessionStorage.setItem("isSubscribed", false)
        }
        else {
          if (today > subscribedTill) {
            window.sessionStorage.setItem("isSubscribed", false)
          }
          else {
            window.sessionStorage.setItem("isSubscribed", true)
          }
        }
        alert(res.payload?.message)
        navigate("/")
        window.location.reload();
      }
      else {
        alert(res.payload?.message)
      }
      // console.log('Submitted Data:', ip, image);
    });
    // const user = Array.isArray(postValue) && postValue.find(user_id => user_id.userid === ip.userid);
    // if (user) {
    //   if (ip.pwd === user.pwd) {
    //     window.sessionStorage.setItem('token_email', user.mail);
    //     window.sessionStorage.setItem('token_user', user.userid);
    //     window.sessionStorage.setItem('token_role', "user");
    //     navigate('/');
    //     window.location.reload()
    //   } else {
    //     alert('Incorrect Password');
    //   }
    // } else {
    //   alert('Invalid UserId');
    // }
  }

  return (
    <Box sx={{ p: "5vh 0" }}>
      <Container maxWidth="sm">
        <Box component="form" onSubmit={submitHandler}>
          <Typography variant="h4" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bolder", mb: 3, textAlign: "center" }}>
            Login
          </Typography>
          <TextField
            fullWidth
            label="UserId"
            name="userid"
            value={ip.userid}
            onChange={changeHandler}
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Password"
            name="pwd"
            type="password"
            value={ip.pwd}
            onChange={changeHandler}
            margin="normal"
            variant="outlined"
          />
          <Button type="submit" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 5%", fontFamily: "nunitoSans, sans-serif", mt: 2 }}>Login</Button>

        </Box>
        <Typography sx={{ mt: 2 }}>Don't have an account, Please <Link to="/registration">Sign Up</Link> Now</Typography>
      </Container>
    </Box>
  );
}

export default Login;