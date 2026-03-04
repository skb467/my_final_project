import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { postUsers } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function Registration() {
  let navigate = useNavigate()
  const dispatch = useDispatch();

  const [ip, setIp] = useState({
    fname: '',
    lname: '',
    mail: '',
    userid: '',
    pwd: '',
    errors: {
      fname: "",
      lname: "",
      mail: "",
      userid: "",
      pwd: "",
    }
  });
  const [image, setImage] = useState();

  const emailReg = RegExp('^([a-z0-9.-]+)@([a-z]{4,12}).([a-z.]{2,20})$')

  const changeHandler = (event) => {
    const { name, value } = event.target;
    let err = { ...ip.errors };
    {
      switch (name) {
        case "fname": err.fname = value.length < 1 ? "*required filled" : (value.length < 3 ? "*minimum 3 characters required" : "");
          break;
        case "lname": err.lname = value.length < 1 ? "*required filled" : (value.length < 3 ? "*minimum 3 characters required" : "");
          break;
        case "mail": err.mail = value.length < 1 ? "*required filled" : (value.length < 10 ? "minimum 10 characters required" : ((!emailReg.test(value)) ? "Wrong Pattern" : ""));
          break;
        case "userid": err.userid = value.length < 1 ? "*required filled" : "";
          break;
        case "pwd": err.pwd = value.length < 1 ? "*required filled" : (value.length < 6 ? "password must be 6 characters" : "");
          break;
        default: console.log("")
      }
    }
    setIp({ ...ip, [name]: value, errors: err });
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
    if (ip.fname.length !== 0 && ip.lname.length !== 0 && ip.mail.length !== 0 && ip.userid.length !== 0 && ip.pwd.length !== 0 && ip.errors.fname.length === 0 && ip.errors.lname.length === 0 && ip.errors.mail.length === 0 && ip.errors.userid.length === 0 && ip.errors.pwd.length === 0) {
      const posted = {
        fname: ip.fname,
        lname: ip.lname,
        mail: ip.mail,
        userid: ip.userid,
        pwd: ip.pwd,
        profimg: image
      };
      dispatch(postUsers(posted)).then((res) => {
        if (res.payload?.message === "User registered successfully and send otp please verify your email") {
          window.sessionStorage.setItem('user_mail', res.payload.data.mail);
          alert(res.payload?.message)
          navigate("/verify-email")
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
          Registration
        </Typography>
        <TextField
          fullWidth
          label="First Name"
          variant="outlined"
          margin="normal"
          id="firstname"
          name="fname"
          onChange={changeHandler}
        />
        {
          ip.errors.fname.length > 0 ? <p className="text-end text-danger">{ip.errors.fname}</p> : ""
        }
        <TextField
          fullWidth
          label="Last Name"
          variant="outlined"
          margin="normal"
          id="lastname"
          name="lname"
          onChange={changeHandler}
        />
        {
          ip.errors.lname.length > 0 ? <p className="text-end text-danger">{ip.errors.lname}</p> : ""
        }
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
          id="email"
          name="mail"
          onChange={changeHandler}
        />
        {
          ip.errors.mail.length > 0 ? <p className="text-end text-danger">{ip.errors.mail}</p> : ""
        }
        <TextField
          fullWidth
          label="UserId"
          variant="outlined"
          margin="normal"
          id="user-id"
          name="userid"
          onChange={changeHandler}
        />
        {
          ip.errors.userid.length > 0 ? <p className="text-end text-danger">{ip.errors.userid}</p> : ""
        }
        <TextField
          fullWidth
          label="Password"
          variant="outlined"
          margin="normal"
          type="password"
          id="password"
          name="pwd"
          onChange={changeHandler}
        />
        {
          ip.errors.pwd.length > 0 ? <p className="text-end text-danger">{ip.errors.pwd}</p> : ""
        }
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
        <Button type="submit" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 5%", fontFamily: "nunitoSans, sans-serif", mt: 2 }}>Signup</Button>
      </Box>
    </Container>
  );
}

export default Registration;