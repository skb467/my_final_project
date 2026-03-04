import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers, subscribeUsers } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography, Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid2';

function Subscribe() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { postValue } = useSelector(state => state.posts);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const users = postValue?.data;
  const me = Array.isArray(users) && users.find(user => user?._id === window.sessionStorage.token_id);

  function submithandler(event, days) {
    event.preventDefault();
    const today = new Date();
    const subscribedTill = new Date(today);
    subscribedTill.setDate(today.getDate() + days);

    const posted = {
      id: me._id,
      fname: me.fname,
      lname: me.lname,
      mail: me.mail,
      userid: me.userid,
      pwd: me.pwd,
      profimg: me.profimg,
      subscribedTill: subscribedTill,
    };

    dispatch(subscribeUsers(posted)).then((res) => {
      if (res.payload?.message === "User subscribed successfully") {
        window.sessionStorage.setItem("isSubscribed", "true");
        alert(res.payload?.message);
        window.location.reload()
      } else {
        alert(res.payload?.message);
      }
    });
  }

  const isSubscribed = window.sessionStorage.getItem("isSubscribed") === "true";

  return (
    <Box sx={{ padding: "4vh 6vw" }}>
      <Typography
        variant="h4"
        sx={{
          color: "#343434",
          fontFamily: "lora-roman, sans-serif",
          fontWeight: "bold",
          m: "8vh 0 6vh",
          textAlign: "center"
        }}
      >
        {isSubscribed ? "You are already subscribed" : "Choose Your Subscription"}
      </Typography>

      {isSubscribed ? (
        <Typography variant="h6" sx={{ textAlign: "center", color: "green", mt: 4 }}>
          Please enjoy your plan!
        </Typography>
      ) : (
        <Grid container spacing={5} justifyContent="center">
          {/* Basic Plan */}
          <Grid xs={12} sm={6} md={4}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", p: 2, borderRadius: "12px", boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h5" sx={{ fontWeight: "600", mb: 1 }}>Basic</Typography>
                <Typography variant="h6" sx={{ color: "brown", mb: 2 }}>₹199 / month</Typography>
                <Typography sx={{ mb: 1 }}>• Unlimited downloads</Typography>
                <Typography sx={{ mb: 1 }}>• Limited access</Typography>
                <Typography sx={{ mb: 1 }}>• 30 days validity</Typography>
              </CardContent>
              <Box component="form" onSubmit={(e) => submithandler(e, 30)} sx={{ mb: 2 }}>
                <Button variant="contained" type="submit" sx={{ mt: "auto", backgroundColor: "#283847", borderRadius: "50px", px: 4 }}>
                  Subscribe
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Standard Plan */}
          <Grid xs={12} sm={6} md={4}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", p: 2, borderRadius: "12px", boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h5" sx={{ fontWeight: "600", mb: 1 }}>Standard</Typography>
                <Typography variant="h6" sx={{ color: "brown", mb: 2 }}>₹499 / 6 months</Typography>
                <Typography sx={{ mb: 1 }}>• Unlimited downloads</Typography>
                <Typography sx={{ mb: 1 }}>• Priority support</Typography>
                <Typography sx={{ mb: 1 }}>• 180 days validity</Typography>
              </CardContent>
              <Box component="form" onSubmit={(e) => submithandler(e, 180)} sx={{ mb: 2 }}>
                <Button variant="contained" type="submit" sx={{ mt: "auto", backgroundColor: "#283847", borderRadius: "50px", px: 4 }}>
                  Subscribe
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Premium Plan */}
          <Grid xs={12} sm={6} md={4}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", p: 2, borderRadius: "12px", boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h5" sx={{ fontWeight: "600", mb: 1 }}>Premium</Typography>
                <Typography variant="h6" sx={{ color: "brown", mb: 2 }}>₹999 / year</Typography>
                <Typography sx={{ mb: 1 }}>• Unlimited downloads</Typography>
                <Typography sx={{ mb: 1 }}>• Exclusive content</Typography>
                <Typography sx={{ mb: 1 }}>• 365 days validity</Typography>
              </CardContent>
              <Box component="form" onSubmit={(e) => submithandler(e, 365)} sx={{ mb: 2 }}>
                <Button variant="contained" type="submit" sx={{ mt: "auto", backgroundColor: "#283847", borderRadius: "50px", px: 4 }}>
                  Subscribe
                </Button>
              </Box>
            </Card>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}

export default Subscribe;