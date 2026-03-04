import React, { useEffect, useState } from 'react';
import { deleteDownload, getBooks, getDownload } from '../../Redux/Slice/AuthSlice/AuthSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Typography, Box, TextField, Select, MenuItem } from '@mui/material';
import Grid from '@mui/material/Grid2';

function Download() {
  const dispatch = useDispatch();
  const { postValue, downloadValue } = useSelector(state => state.posts);

  useEffect(() => {
    dispatch(getBooks());
    dispatch(getDownload());
  }, [dispatch]);

  const books = postValue?.data
    // console.log(books)
    const downloads = downloadValue?.data
    // console.log(downloads)

  let mydownloads = Array.isArray(downloads) && downloads.filter(book => book?.userId === window.sessionStorage.token_id);
  
  // console.log(mydownloads)
  let mybooks = [];
  if (Array.isArray(books) && Array.isArray(downloads)) {
    books.filter(book => {
      return mydownloads.some(dbooks => dbooks.bookId === book._id);
    }).map(book => {
      mybooks.push(book);
    });
  }

  // console.log(mybooks);

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  const sortedBooks = [...mybooks].sort((a, b) => {
    if (sortOrder === "aToZ") {
      return a.name.localeCompare(b.name);
    } else if (sortOrder === "zToA") {
      return b.name.localeCompare(a.name);
    } else {
      return 0;
    }
  });

  return (
    <Container maxWidth="xl" sx={{ p: "5vh 0" }}>
      <Typography variant="h4" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bolder", mb: 3, textAlign: "center" }}>
        Rent Book
      </Typography>
      <Container>
        <Box component="form" mb={5}>
          <Grid container>
            <Grid size={{ xs: 12 }}>
              <Box display="flex" justifyContent="center" mb={3}>
                <TextField
                  fullWidth
                  type="text"
                  sx={{ padding: "0 0 !important" }}
                  placeholder="Search your book..."
                  onChange={(event) => setSearch(event.target.value)}
                />
                <Button
                  variant="outlined"
                  color="black"
                  onClick={() => window.location.reload()}
                  sx={{ ml: { xs: 3 }, width: { md: 'auto' } }}
                >
                  Refresh
                </Button>
              </Box>
              <Box display="flex" justifyContent="flex-end" mb={3}>
                <Select
                  value={sortOrder}
                  onChange={handleSortChange}
                  displayEmpty
                  sx={{ minWidth: 120 }}
                >
                  <MenuItem value="default">Default</MenuItem>
                  <MenuItem value="aToZ">A-Z</MenuItem>
                  <MenuItem value="zToA">Z-A</MenuItem>
                </Select>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", fontSize: "20px", textAlign: "center" }}>Sl No</TableCell>
              <TableCell sx={{ fontWeight: "bold", fontSize: "20px", textAlign: "center" }}>Image</TableCell>
              <TableCell sx={{ fontWeight: "bold", fontSize: "20px", textAlign: "center" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold", fontSize: "20px", textAlign: "center" }}>Author</TableCell>
              <TableCell sx={{ fontWeight: "bold", fontSize: "20px", textAlign: "center" }}>Genre</TableCell>
              <TableCell sx={{ fontWeight: "bold", fontSize: "20px", textAlign: "center" }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {
              Array.isArray(sortedBooks) && sortedBooks.filter((item) => {
                if (search === "") {
                  return item;
                } else if (item.name.toLowerCase().includes(search.toLowerCase())) {
                  return item;
                }
              })
                .map((books, index) => (
                  <TableRow key={index} sx={{ backgroundColor: index % 2 === 0 ? "white" : "rgb(244, 240, 240)" }}>
                    <TableCell sx={{ fontSize: "16px", textAlign: "center" }}>{index + 1}</TableCell>
                    <TableCell sx={{ fontSize: "16px", textAlign: "center", height: "15vh", width: "10vw" }}>
                      <img src={Array.isArray(books?.image) ? books.image[0]?.url : ""} alt="" style={{ maxHeight: "100%", maxWidth: "100%" }} />
                    </TableCell>
                    <TableCell sx={{ fontSize: "16px", textAlign: "center" }}>{books.name}</TableCell>
                    <TableCell sx={{ fontSize: "16px", textAlign: "center" }}>{books.author}</TableCell>
                    <TableCell sx={{ fontSize: "16px", textAlign: "center" }}>{books.genre}</TableCell>
                    <TableCell sx={{ fontSize: "16px", textAlign: "center" }}>
                      <Button component={Link} to={`/library/${books._id}`} variant="contained" color="primary" size="small" style={{ marginRight: '5px' }}>
                        Details
                      </Button>
                      <Button component={Link} to={`https://skb467.github.io/content/`} variant="contained" size="small" style={{ backgroundColor: "#385777", marginRight: '5px' }}>
                        Read
                      </Button>
                      <Button onClick={() => {
                        const downloadItem = Array.isArray(downloads) && downloads.find(dbook => dbook.bookId === books._id && dbook.userId === window.sessionStorage.token_id);
                        console.log(downloadItem._id)
                        if (downloadItem) {
                          dispatch(deleteDownload(downloadItem._id));
                        }
                      }} variant="contained" color="error" size="small">
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
            }
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default Download;