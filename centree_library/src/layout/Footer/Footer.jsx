import React from 'react'
import { Link } from 'react-router-dom'
import { Box, Button, Container, TextField, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'

const Footer = () => {
    return (
        <Box component="footer" sx={{ background: "linear-gradient(to right, rgba(1, 12, 54, 0.8), rgba(1, 12, 54, 0.8)), url('./asset/image/about-bg.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "100% 100%" }}>
            <Container>
                <Grid container rowSpacing={6} sx={{ alignItems: "center", p: "10vh 0 6vh" }}>
                    <Grid size={{ sm: 6, xs: 12 }}>
                        <Box sx={{ display: { xs: "flex", md: "block" }, justifyContent: { xs: "center" }  }}>
                            <img src="./asset/image/logo.png" alt="" width="30%" />
                        </Box>
                    </Grid>
                    <Grid size={{ sm: 6, xs: 12 }}>
                        <Box component="form" sx={{ display: 'flex', justifyContent: "flex-end", alignItems: "baseline" }}>
                            <TextField fullWidth type="email" placeholder="Enter your email" variant="standard" sx={{ backgroundColor: 'transparent', borderBottom: '1px solid #fff', width: '100%', textTransform: 'capitalize', input: { color: "white", p: "15px 30px", "::placeholder": { color: "white" } } }} />
                            <Button type="submit" sx={{ border: "none", color: "#000", backgroundColor: "#dbb479", fontSize: "14", borderRadius: "0", p: "15px 30px" }}>SUBSCRIBE</Button>
                        </Box>
                    </Grid>
                    <Grid size={12}>
                        <Grid container>
                            <Grid size={3} sx={{ display: "flex", justifyContent: "center", borderRight: "1px solid white" }}><Typography as={Link} to="/" style={{ color: "white", fontWeight: "bold", fontSize: "17px" }}>Home</Typography></Grid>
                            <Grid size={3} sx={{ display: "flex", justifyContent: "center", borderRight: "1px solid white" }}><Typography as={Link} to="/about" style={{ color: "white", fontWeight: "bold", fontSize: "17px" }}>About</Typography></Grid>
                            <Grid size={3} sx={{ display: "flex", justifyContent: "center", borderRight: "1px solid white" }}><Typography as={Link} to="/library" style={{ color: "white", fontWeight: "bold", fontSize: "17px" }}>Library</Typography></Grid>
                            <Grid size={3} sx={{ display: "flex", justifyContent: "center" }}><Typography as={Link} to="/contact" style={{ color: "white", fontWeight: "bold", fontSize: "17px" }}>Contact</Typography></Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Container>
            <hr style={{ color: "white" }}/>
            <Typography sx={{ textAlign: "center", color: "white", p: "0 3vw" }}>By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners. 2024 © Sudip Kumar Bose. All rights reserved.</Typography>
        </Box>
    )
}

export default Footer