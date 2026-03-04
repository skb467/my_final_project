import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { getBooks, getDownload, postDownload } from '../../Redux/Slice/AuthSlice/AuthSlice'
import { Box, Button, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'

function Singlebook() {
    const navigate = useNavigate()
    const { bookid } = useParams()
    const dispatch = useDispatch()
    const { postValue, downloadValue } = useSelector(state => state.posts)

    useEffect(() => {
        dispatch(getBooks());
        dispatch(getDownload())
    }, [dispatch])

    const books = postValue?.data
    // console.log(books)
    const downloads = downloadValue?.data
    // console.log(downloads)

    const singlebook = Array.isArray(books) && books.find(book => book?._id === bookid)
    // console.log(singlebook);

    function bookcheck() {
        let mydownloads = Array.isArray(downloads) && downloads.filter(book => book?.userId === window.sessionStorage.token_id)
        return mydownloads
    }
    console.log(bookcheck());
    console.log(bookcheck().length);
    // console.log(Array.isArray(bookcheck()) && bookcheck().find(book => book?.bid === bookid));



    function submithandler(event) {
        event.preventDefault()
        const posted = {
            bookId: bookid,
            userId: window.sessionStorage.token_id,
        };

        if (Array.isArray(bookcheck()) && bookcheck().find(book => book?.bookId === bookid)) (
            alert("Book is already downloaded")
        )
        if (window.sessionStorage.isSubscribed === "false") {
            if (Array.isArray(bookcheck()) && bookcheck().length > 0) {
                alert("You can only download one book without subscription.");
                navigate('/subscribe')
                return;
            }
            else {
                dispatch(postDownload(posted)).then((res) => {
                    bookcheck()
                    alert(res.payload.message);
                    bookcheck()
                    getDownload()
                    window.location.reload()
                })
            }
        }

        else (
            dispatch(postDownload(posted)).then((res) => {
                bookcheck()
                alert(res.payload.message);
                bookcheck()
                getDownload()
                window.location.reload()
            })
        );
    }

    return (
        <Box sx={{ padding: '2vh 6vw 5vh' }}>
            <Typography variant="h4" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", m: "8vh 0 6vh", textAlign: "center" }}>
                Book Description
            </Typography>
            <Grid container spacing={2} justifyContent="space-between">
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh", position: "sticky", top: 50 }}>
                        <img src={Array.isArray(singlebook?.image) ? singlebook.image[0]?.url : ""} alt="" style={{ maxWidth: "100%", maxHeight: "100%" }} />
                    </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: "600" }}>{singlebook?.name}</Typography>
                        <Typography variant="h6" sx={{ color: 'brown' }} >₹ {singlebook?.price}</Typography>
                        <Box component="form" onSubmit={submithandler} sx={{ mb: 2 }}>
                            <Button
                                type="submit"
                                disabled={Array.isArray(bookcheck()) && bookcheck().some(book => book.bookId === bookid)}
                                sx={{
                                    backgroundColor: Array.isArray(bookcheck()) && bookcheck().some(book => book.bookid === bookid) ? "blue" : "#385777",
                                    color: "white",
                                    border: "none",
                                    outline: "none",
                                    borderRadius: "50px",
                                    p: "1% 5%",
                                    fontFamily: "nunitoSans, sans-serif",
                                    mt: 2
                                }}
                            >
                                {Array.isArray(bookcheck()) && bookcheck().some(book => book.bookId === bookid) ? "Downloaded" : "Download"}
                            </Button>
                        </Box>
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: "800" }}>Book Description:</Typography>
                        <Typography><b>Author:</b> {singlebook?.author}</Typography>
                        <Typography><b>Publisher:</b> {singlebook?.publisher}</Typography>
                        <Typography><b>Genre:</b> {singlebook?.genre}</Typography>
                        <Typography><b>Description:</b> {singlebook?.description}</Typography>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    )
}

export default Singlebook