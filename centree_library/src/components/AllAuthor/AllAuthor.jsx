import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBooks } from '../../Redux/Slice/AuthSlice/AuthSlice'
import { Link } from 'react-router-dom'
import { Box, Button, Container, List, ListItem, MenuItem, Select, TextField, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'


function AllAuthor() {
  const dispatch = useDispatch()
  const { postValue } = useSelector(state => state.posts)

  useEffect(() => {
    dispatch(getBooks())
  }, [dispatch])

  const books = postValue?.data
  // console.log(books)

  let uniqueAuthors = Array.isArray(books) && [...new Set(books.map(book => book?.author))];
  // console.log(uniqueAuthors);

  const [search, setSearch] = useState("")
  const [sortOrder, setSortOrder] = useState("default");

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  const sortedAuthors = Array.isArray(uniqueAuthors) && [...uniqueAuthors].sort((a, b) => {
    if (sortOrder === "aToZ") {
      return a.localeCompare(b);
    } else if (sortOrder === "zToA") {
      return b.localeCompare(a);
    } else {
      return 0;
    }
  });

  return (
    <Box sx={{ pb: 3 }}>
      <Container>
        <Typography variant="h4" sx={{ color: '#343434', fontFamily: 'lora-roman, sans-serif', fontWeight: 'bold', p: '8vh 0 6vh', textAlign: 'center' }}>
          All Authors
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
        <List>
          {
            Array.isArray(sortedAuthors) && sortedAuthors.filter((item) => {
              if (search === "") {
                return item;
              }
              else if (item.toLowerCase().includes(search.toLowerCase())) {
                return item;
              }
            })
              .map((author, index) => (
                <ListItem key={index} sx={{ p: 0 }}>
                  <Typography variant="body1" component={Link} to={`/author/${author.toLowerCase().split(' ').join('_')}`} sx={{ color: "black" }}>{author}</Typography>
                </ListItem>
              ))
          }
        </List>
      </Container>
    </Box>
  )
}

export default AllAuthor