import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
// import MenuIcon from '@mu/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
// import AdbIcon from '@mui/icons-material/Adb';
import { IoSchool } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import {Link} from "react-router-dom"
const pages = ['Home', 'Courses'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = ( event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <AppBar position="sticky" sx={{background:"#fff",boxShadow:"0px 0px 5px grey"}} >
        <Toolbar disableGutters sx={{display:"flex",justifyContent:"space-between",paddingX:"0.5rem"}}>
          {/* big navbar */}
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 800,
              color: '#000',
              fontSize:"1.4rem",
              textDecoration: 'none',
              alignItems:"center",
              gap:"0.2rem"
            }}
          >
            <IoSchool/>
            CourseHub
          </Typography>
           <Box sx={{gap:"1rem",display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => (
             page == "Home"?(
               <Link key={page}
              to={`/`}
                style={{ fontWeight:"500",fontSize:"1.01rem",color: '#404040',textTransform:"none", display: 'block' }}>{page}</Link>
             ):(
               <Link key={page}
              to={`/${page.toLowerCase()}`}
                style={{ fontWeight:"500",fontSize:"1.01rem",color: '#404040',textTransform:"none", display: 'block' }}>{page}</Link>
             )
            ))}
          </Box>
         <Button sx={{display: { xs: 'none', md: 'flex' } }} >
            <Link to='/login' style={{fontSize:"1rem",background:"#a855f7",padding:"0.7rem 1.3rem",borderRadius:"1rem",fontWeight:"bold",color:"#fff"}}>Login</Link>
         </Button>


          {/* small navbar  */}
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              display: { xs: 'flex', md: 'none' },
              fontFamily: 'monospace',
              fontWeight: 800,
              color: '#000',
              fontSize:"1.4rem",
              textDecoration: 'none',
              alignItems:"center",
              gap:"0.2rem"
            }}
          >
            <IoSchool/>
            CourseHub
          </Typography>
            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
            <GiHamburgerMenu color='black'/>

            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                {page == "Home"?(
                   <Link key={page}
              to={`/`}
                style={{ fontWeight:"500",fontSize:"1.01rem",color: '#404040',textTransform:"none", display: 'block' }}>{page}</Link>
                ):(
                   <Link key={page}
              to={`/${page.toLowerCase()}`}
                style={{ fontWeight:"500",fontSize:"1.01rem",color: '#404040',textTransform:"none", display: 'block' }}>{page}</Link>
                )}
                </MenuItem>
              ))}
                <Link to='/login' style={{textAlign:"left",fontSize:"1rem",padding:"0.7rem 1.3rem",color:"#000"}}>Login</Link>
            </Menu>
          </Box>
        </Toolbar>
    </AppBar>
  );
}
export default ResponsiveAppBar;
