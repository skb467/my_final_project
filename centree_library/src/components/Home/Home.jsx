import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBooks } from '../../Redux/Slice/AuthSlice/AuthSlice'
import { Link } from 'react-router-dom'
import { Box, Button, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'

function Home() {
  const dispatch = useDispatch()
  const { postValue } = useSelector(state => state.posts)

  useEffect(() => {
    dispatch(getBooks())
  }, [dispatch])

  const books = postValue?.data
  // console.log(books)

  return (
    <div>
      <Box component="section" sx={{ height: "600px", background: "linear-gradient(to right, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('./asset/image/banner.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "100% 100%" }}>
        <Box sx={{ p: "0 8%" }}>
          <Box style={{ height: "550px", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Box sx={{ width: "80%", textAlign: "center" }}>
              <Typography variant="h5" sx={{ fontFamily: "lora-italic, sans-serif", color: "#ffe8d3", marginBottom: "10px" }}>Centree Library</Typography>
              <Typography variant="h2" sx={{ fontFamily: "lora-italic, sans-serif", color: "white", marginBottom: "30px", marginTop: "10px" }}>A Library is a House of Hope</Typography>
              <Button component={Link} to="/library" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "2% 4%", fontFamily: "nunitoSans, sans-serif" }}>READ MORE</Button>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box component="section">
        <Box sx={{ p: "0 8% 4vh" }}>
          <Box sx={{ mb: "20px" }}>
            <Typography variant="h4" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", m: "8vh 0 6vh", textAlign: "center" }}>
              All Books
            </Typography>
            <Grid container rowSpacing={7} sx={{ mb: 6, justifyContent: "center", gap: 4 }}>
              {
                Array.isArray(books) && books.slice(0, 4).map((book, index) => (
                  <Grid key={index}>
                    <Box sx={{ width: { sm: "18rem", xs: "12rem" }, height: { sm: "400px", xs: "330px" }, boxShadow: "0 0 14px 2px grey", borderRadius: "10px" }}>
                      <Box className="d-flex justify-content-center align-items-center" sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: { sm: "65%", xs: "50%" }, mb: 3, pt: 1 }}>
                        <img src={Array.isArray(book?.image) ? book.image[0]?.url : ""} alt="" style={{ maxWidth: "100%", maxHeight: "100%" }} />
                      </Box>
                      <Box sx={{ px: 3 }}>
                        <Typography variant="body1" sx={{ fontFamily: "lora-italic, sans-serif", marginBottom: "3%" }}>{book.author}</Typography>
                        <Typography as={Link} to={`/library/${book._id}`} variant="h6" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", color: "black" }}>{book.name}</Typography>
                        <Typography sx={{ fontSize: "17px", fontFamily: "nunitoSans, sans-serif", fontWeight: "bold", marginTop: "4%", color: "#d65955" }}>₹ {book.price}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))
              }
            </Grid>
            <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
              <Button as={Link} to="/library" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 2%", fontFamily: "nunitoSans, sans-serif" }}>View All</Button>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box component="section" sx={{ backgroundColor: "rgb(239, 234, 234)" }}>
        <Box sx={{ p: "1vh 8% 10vh" }}>
          <Typography variant="h4" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", m: "8vh 0 6vh", textAlign: "center" }}>
            About Us
          </Typography>
          <Typography variant="body1" sx={{ fontFamily: "lora-italic, sans-serif" }}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam voluptate obcaecati eligendi quod quisquam beatae rerum. Dolores aliquid quae eius, odio quibusdam magnam eaque, expedita, fugit voluptatem dicta iste laboriosam nisi sapiente sint nam sequi consectetur. Deserunt iste aliquid harum, voluptatem eum explicabo, rerum debitis animi quas impedit sunt qui quam vero id officia. Reiciendis reprehenderit corporis quisquam. Nihil neque possimus, placeat illum rerum architecto omnis commodi ad iure, exercitationem quas saepe! Expedita fuga vel odio libero? Nesciunt repellendus maxime fugiat quasi dolorum quos odio. Deleniti totam error quam minus! Minus, doloribus. Doloribus quis tempora sed perferendis error, officiis minus, tempore quisquam enim, repudiandae magni maiores laboriosam animi nihil quasi placeat labore! Nulla rem ipsam aliquam optio numquam quaerat praesentium aperiam corporis, reiciendis possimus modi blanditiis dicta consequuntur aut dolorem aliquid maiores? Suscipit explicabo non corrupti, tempora qui sint facere cumque excepturi! Consequuntur quas exercitationem in expedita? Odit reprehenderit inventore, dolores laudantium rerum earum harum maxime dolor ea enim quia repellendus, praesentium aut ipsum, eum neque animi? Veniam, aperiam illum dolorem, quam provident facilis ipsum atque possimus dolor accusamus ab doloremque in, cumque eius maxime nesciunt. Perferendis, incidunt ad numquam assumenda perspiciatis deserunt aspernatur, dignissimos eligendi, placeat eaque quaerat sequi. Adipisci qui, nam harum totam atque ab, ut, beatae iure nemo ipsum similique! Aliquid ut velit tenetur facere dolore accusamus excepturi delectus pariatur ex quas consequuntur dolores sed iste eaque cupiditate dolor esse recusandae mollitia sapiente ad, id tempore eveniet dignissimos. Alias libero sapiente architecto autem consequatur ratione tenetur, laboriosam magnam dolor voluptate. Odit, sit sint esse voluptatum maiores, cum ullam nulla excepturi blanditiis possimus dolorem ex? Tempore, ipsam, deleniti unde ullam et aliquid suscipit illo saepe doloribus accusamus ab distinctio facere iure impedit! Ex earum enim iste, in qui alias a nemo quidem nulla error voluptas corrupti ullam. Nostrum, magni et? Optio natus, necessitatibus quidem odio nisi illum!<Link to="/about">Read More...</Link></Typography>
        </Box>
      </Box>
      <Box component="section">
        <Box sx={{ p: "0 8% 10vh" }}>
          <Box>
            <Typography variant="h4" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", m: "8vh 0 6vh", textAlign: "center" }}>
              Browse Books by Genre
            </Typography>
            <Grid container rowSpacing={4} columnSpacing={{ xs: 3, sm: 1, md: 3 }} sx={{ justifyContent: "center", marginBottom: "8vh" }}>
              <Box sx={{ boxShadow: "1px 1px 5px 0 grey", width: "14rem", height: "280px" }}>
                <img src="./asset/image/adventure.jpg" alt="" width="100%" height="65%" />
                <Box sx={{ display: "flex", justifyContent: "center", p: "20px 0" }}>
                  <Typography variant="h5" as={Link} to="/genre/adventure" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", textAlign: "center", color: "black" }}>Adventure</Typography>
                </Box>
              </Box>
              <Box sx={{ boxShadow: "1px 1px 5px 0 grey", width: "14rem", height: "280px" }}>
                <img src="./asset/image/biography.png" alt="" width="100%" height="65%" />
                <Box sx={{ display: "flex", justifyContent: "center", p: "20px 0" }}>
                  <Typography variant="h5" as={Link} to="/genre/biography" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", textAlign: "center", color: "black" }}>Biography</Typography>
                </Box>
              </Box>
              <Box sx={{ boxShadow: "1px 1px 5px 0 grey", width: "14rem", height: "280px" }}>
                <img src="./asset/image/detective.jpg" alt="" width="100%" height="65%" />
                <Box sx={{ display: "flex", justifyContent: "center", p: "20px 0" }}>
                  <Typography variant="h5" as={Link} to="/genre/detective" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", textAlign: "center", color: "black" }}>Detective</Typography>
                </Box>
              </Box>
              <Box sx={{ boxShadow: "1px 1px 5px 0 grey", width: "14rem", height: "280px" }}>
                <img src="./asset/image/science.jpg" alt="" width="100%" height="65%" />
                <Box sx={{ display: "flex", justifyContent: "center", p: "20px 0" }}>
                  <Typography variant="h5" as={Link} to="/genre/science" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", textAlign: "center", color: "black" }}>Science</Typography>
                </Box>
              </Box>
              <Box sx={{ boxShadow: "1px 1px 5px 0 grey", width: "14rem", height: "280px" }}>
                <img src="./asset/image/action.jpg" alt="" width="100%" height="65%" />
                <Box sx={{ display: "flex", justifyContent: "center", p: "20px 0" }}>
                  <Typography variant="h5" as={Link} to="/genre/action" sx={{ fontFamily: "lora-roman, sans-serif", fontWeight: "bold", textAlign: "center", color: "black" }}>Action</Typography>
                </Box>
              </Box>
            </Grid>
            <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
              <Button as={Link} to="/genre" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 2%", fontFamily: "nunitoSans, sans-serif" }}>EXPLORE MORE</Button>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box component="section" sx={{ backgroundColor: "rgb(239, 234, 234)", p: "1vh 0 10vh" }}>
        <Box sx={{ p: "0 8%" }}>
          <Box sx={{ mb: "20px" }}>
            <Typography variant="h4" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", m: "8vh 0 6vh", textAlign: "center" }}>
              Noted Author
            </Typography>
          </Box>
          <Grid container rowSpacing={2} columnSpacing={{ xs: 0, sm: 1, md: 6 }} sx={{ mb: 6 }}>
            <Box sx={{ width: { xl: "40%", md: "100%" }, position: "relative", marginBottom: "1vh" }}>
              <img src="./asset/image/ray.jpg" alt="" width="100%" />
            </Box>
            <Box sx={{ width: { xl: "55%", md: "100%" } }}>
              <Typography variant="h5" component={Link} to="/author/satyajit_ray" sx={{ fontWeight: "bold", color: "black" }}>Satyajit Ray</Typography>
              <Typography sx={{ mt: 2 }}>Satyajit Ray (2 May 1921 - 23 April 1992) was an Indian film director, screenwriter, author, lyricist, magazine editor, illustrator, calligrapher, and composer. Ray is widely considered one of the greatest and most influential film directors in the history of cinema.</Typography>
            </Box>
          </Grid>
          <Grid container rowSpacing={4} columnSpacing={{ xs: 0, sm: 1, md: 6 }} sx={{ mb: 6 }}>
            <Box sx={{ width: { xl: "55%", md: "100%" } }}>
              <Typography variant="h5" component={Link} to="/author/rabindranath_tagore" sx={{ fontWeight: "bold", color: "black" }}>Rabindranath Tagore</Typography>
              <Typography sx={{ mt: 2 }}>Rabindranath Thakur (anglicised as Rabindranath Tagore, 7 May 1861 - 7 August 1941) was an Indian polymath who worked as a poet, writer, playwright, composer, philosopher, social reformer, and painter of the Bengal Renaissance. He reshaped Bengali literature and music as well as Indian art with Contextual Modernism in the late 19th and early 20th centuries. Author of the "profoundly sensitive, fresh and beautiful" poetry of Gitanjali, in 1913 Tagore became the first non-European and the first lyricist to win the Nobel Prize in Literature. Tagore's poetic songs were viewed as spiritual and mercurial; where his elegant prose and magical poetry were widely popular in the Indian subcontinent. He was a fellow of the Royal Asiatic Society. Referred to as "the Bard of Bengal", Tagore was known by the sobriquets Gurudeb, Kobiguru, and Biswokobi.</Typography>
            </Box>
            <Box sx={{ width: { xl: "40%", md: "100%" }, marginBottom: "1vh" }}>
              <img src="./asset/image/tagore.jpg" alt="" width="100%" />
            </Box>
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <Button as={Link} to="/author" sx={{ backgroundColor: "#385777", color: "white", border: "none", outline: "none", borderRadius: "50px", p: "1% 2%", fontFamily: "nunitoSans, sans-serif" }}>View All</Button>
          </Box>
        </Box>
      </Box>
    </div>
  )
}

export default Home