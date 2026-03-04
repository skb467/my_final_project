import * as React from 'react';
import PropTypes from 'prop-types';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import './Header.css';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import baseurl from '../../api/api_url/api_url';

const drawerWidth = 240;

function Header(props) {
    let navigate = useNavigate();
    let [logged, setLogged] = useState("shown");
    let [normal, setNormal] = useState("notshown");

    function logging() {
        if (window.sessionStorage.length > 1) {
            setLogged("notshown");
            setNormal("shown");
        } else {
            setLogged("shown");
            setNormal("notshown");
        }
    }

    useEffect(() => {
        logging();
    }, [setLogged]);

    function logout() {
        window.sessionStorage.clear();
        navigate("/");
        window.location.reload();
    }

    const { windows } = props;
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen((prevState) => !prevState);
    };

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <Box sx={{ py: 2, backgroundColor: "skyblue" }}>
                <img src=".././asset/image/logo.png" alt="" style={{ maxWidth: "100%", maxHeight: "10vh" }} />
            </Box>
            <Divider />
            <List>
                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/">
                        <ListItemText primary="Home" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/about">
                        <ListItemText primary="About" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/library">
                        <ListItemText primary="Library" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/contact">
                        <ListItemText primary="Contact" />
                    </ListItemButton>
                </ListItem>
                <ListItem className={logged} disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/login">
                        <ListItemText primary="Login" />
                    </ListItemButton>
                </ListItem>
                <ListItem className={logged} disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to={`${baseurl}`} target="_blank">
                        <ListItemText primary="Admin" />
                    </ListItemButton>
                </ListItem>
                <ListItem className={normal} disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/profile">
                        <ListItemText primary="Profile" />
                    </ListItemButton>
                </ListItem>
                <ListItem className={normal} disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} component={Link} to="/download">
                        <ListItemText primary="Download" />
                    </ListItemButton>
                </ListItem>
                <ListItem className={normal} disablePadding>
                    <ListItemButton sx={{ textAlign: 'center' }} onClick={logout}>
                        <ListItemText primary="Logout" />
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    const container = windows !== undefined ? () => windows().document.body : undefined;

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar component="nav" sx={{ backgroundColor: 'skyblue', py: 2, position: 'static', width: '100%' }}>
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Box
                        component="div"
                        sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
                    >
                        <img src=".././asset/image/logo.png" alt="" style={{ maxWidth: "100%", maxHeight: "10vh" }} />

                    </Box>
                    <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                        <Button component={Link} to="/" sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Home</Button>
                        <Button component={Link} to="/about" sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>About</Button>
                        <Button component={Link} to="/library" sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Library</Button>
                        <Button component={Link} to="/contact" sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Contact</Button>
                        <Button component={Link} to="/login" className={logged} sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Login</Button>
                        <Button component={Link} to={`${baseurl}`}  target="_blank" className={logged} sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Admin</Button>
                        <Button component={Link} to="/profile" className={normal} sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Profile</Button>
                        <Button component={Link} to="/download" className={normal} sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Download</Button>
                        <Button onClick={logout} className={normal} sx={{ color: 'black', fontSize: { lg: '18px', sm: '16px' }, px: { lg: 2, sm: 1 } }}>Logout</Button>
                    </Box>
                </Toolbar>
            </AppBar>
            <nav>
                <Drawer
                    container={container}
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
            </nav>
        </Box>
    );
}

Header.propTypes = {
    /**
    * Injected by the documentation to work in an iframe.
    * You won't need it on your project.
    */
    windows: PropTypes.func,
};

export default Header;