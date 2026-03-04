import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBooks } from '../../../Redux/Slice/AuthSlice/AuthSlice'
import { Link, useParams } from 'react-router-dom'
import { Box, Button, Container, MenuItem, Select, TextField, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'

function AuthorBooks() {
  let { bookauthor } = useParams()
  const dispatch = useDispatch()
  const { postValue } = useSelector(state => state.posts)

  useEffect(() => {
    dispatch(getBooks())
  }, [dispatch])

  // console.log(bookauthor.split("_"));

  const books = postValue?.data
  // console.log(books)

  const needbooks = Array.isArray(books) && books.filter(book => book.author.toLowerCase().split(" ").join("_") === bookauthor)
  // console.log(needbooks);

  const [search, setSearch] = useState("")
  const [sortOrder, setSortOrder] = useState("default");

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  const sortBooks = Array.isArray(needbooks) && [...needbooks].sort((a, b) => {
    if (sortOrder === "lowToHigh") {
      return a.price - b.price;
    } else if (sortOrder === "highToLow") {
      return b.price - a.price;
    } else {
      return 0;
    }
  });

  return (
    <Box component="section">
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        {
          bookauthor.split("_").join(" ").split(" ").map((word, index) => (
            <Typography key={index} variant="h4" component="span" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", m: "8vh 0 6vh", textAlign: "center" }}>{word.charAt(0).toUpperCase()}{word.slice(1)}&nbsp;</Typography>
          ))
        }
      </Box>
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
                  <MenuItem value="lowToHigh">Price: Low to High</MenuItem>
                  <MenuItem value="highToLow">Price: High to Low</MenuItem>
                </Select>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
      <Box>
        <Grid container rowSpacing={7} sx={{ mb: 6, justifyContent: "center", gap: 4 }}>
          {
            Array.isArray(sortBooks) && sortBooks.filter((item) => {
              if (search === "") {
                return item;
              }
              else if (item.name.toLowerCase().includes(search.toLowerCase())) {
                return item;
              }
            })
              .map((books, index) => (
                <Grid key={index}>
                  <Box sx={{ width: { sm: "18rem", xs: "12rem" }, height: { sm: "400px", xs: "330px" }, boxShadow: "0 0 14px 2px grey", borderRadius: "10px" }}>
                    <Box className="d-flex justify-content-center align-items-center" sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: { sm: "65%", xs: "50%" }, mb: 3, pt: 1 }}>
                      <img src={Array.isArray(books?.image) ? books.image[0]?.url : ""} style={{ maxWidth: "100%", maxHeight: "100%" }} />
                    </Box>
                    <Box sx={{ px: 3 }}>
                      <Typography variant="body1" sx={{ fontFamily: "lora-italic, sans-serif", marginBottom: "3%" }}>{books.author}</Typography>
                      <Typography as={Link} to={`/library/${books?._id}`} variant="h6" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", color: "black" }}>{books.name}</Typography>
                      <Typography sx={{ fontSize: "17px", fontFamily: "nunitoSans, sans-serif", fontWeight: "bold", marginTop: "4%", color: "#d65955" }}>₹ {books.price}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))
          }
        </Grid>
      </Box>
    </Box>
  )
}

export default AuthorBooks