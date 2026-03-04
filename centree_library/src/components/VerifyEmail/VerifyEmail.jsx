import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { verifyUsers } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function VerifyEmail() {
  let navigate = useNavigate()
  const dispatch = useDispatch();

  const [ip, setIp] = useState({
    otp: '',
    errors: {
      otp: ""
    }
  });

  const changeHandler = (event) => {
    const { name, value } = event.target;
    let err = { ...ip.errors };
    {
      switch (name) {
        case "otp": err.otp = value.length < 1 ? "*required filled" : (value.length < 6 ? "*minimum 6 characters required" : (value.length > 6 ? "*maximum 6 characters required" : ""));
          break;
        default: console.log("")
      }
    }
    setIp({ ...ip, [name]: value, errors: err });
  };

  const submitHandler = (event) => {
    event.preventDefault();
    if (ip.otp.length !== 0 && ip.errors.otp.length === 0) {
      const posted = {
        mail: window.sessionStorage.getItem("user_mail"),
        otp: ip.otp,
      };
      dispatch(verifyUsers(posted)).then((res) => {
        if(res.payload?.message === "Email verified successfully") {
          alert(res.payload?.message)
          window.sessionStorage.removeItem("user_mail")
          navigate("/login")
        }
        else {
          alert(res.payload?.message)
        }        
        // console.log('Submitted Data:', ip, image);
      });
    }
    else {
      alert("Fill the form properly")
    }
  };

  return (
    <Container maxWidth="sm">
      <Box component="form" onSubmit={submitHandler} sx={{ p: "6vh 0" }}>
        <Typography variant="h4" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bolder", mb: 3, textAlign: "center" }}>
          Verify Email
        </Typography>
        <TextField
          fullWidth
          label="Enter OTP"
          variant="outlined"
          margin="normal"
          id="otp"
          name="otp"
          onChange={changeHandler}
        />
        {
          ip.errors.otp.length > 0 ? <p className="text-end text-danger">{ip.errors.otp}</p> : ""
        }
        <br />
        <Button type="submit" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 5%", fontFamily: "nunitoSans, sans-serif", mt: 2 }}>Verify</Button>
      </Box>
    </Container>
  );
}

export default VerifyEmail;