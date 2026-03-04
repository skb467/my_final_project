import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2'


function About() {
    return (
        <Box component="section">
            <Container>
                <Box sx={{ p: "6vh 0" }}>
                    <Typography variant="h4" sx={{ color: "#343434", fontFamily: "lora-roman, sans-serif", fontWeight: "bold", mb: "6vh", textAlign: "center" }}>
                        About Us
                    </Typography>
                    <Grid container spacing={4}>
                        <Grid size={{ md: 6, xs: 12 }} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <img src="./asset/image/about-main.jpg" alt="" style={{ width: "100%", borderRadius: "30px" }} />
                        </Grid>
                        <Grid size={{ md: 6, xs: 12 }}>
                            <Typography variant="body2">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis eius, tempore architecto aliquam error soluta quae dolore fugit sit nostrum quo. Molestias explicabo ullam ex ratione similique tempora tempore veritatis deleniti dolor a quibusdam odio mollitia eaque, numquam esse, voluptas, sit neque. Ipsum recusandae nobis consectetur autem rem ex debitis in corrupti eos sunt cupiditate ad amet suscipit eaque a optio, nihil ea molestias doloribus facere aliquam? Odio ratione unde reprehenderit perferendis tenetur atque labore, sunt nesciunt natus fuga quaerat tempora illum deserunt et quas praesentium? Perferendis, cupiditate deserunt veniam dicta culpa officiis alias at officia provident repudiandae libero, nam earum amet! Sequi autem facere recusandae rerum, eligendi totam eveniet minima deserunt harum itaque nam fugit. Itaque, cum suscipit cumque perspiciatis impedit voluptatibus quisquam voluptate eligendi, quo necessitatibus qui sit eveniet earum reprehenderit nostrum odio officia a quae rem esse magnam placeat sed fugiat? Illum obcaecati autem fugiat voluptatibus hic.
                            </Typography>
                        </Grid>
                    </Grid>
                    <Grid container spacing={4} mt={4}>
                        <Grid size={{ md: 6, sm: 12 }}>
                            <Typography variant="body2">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum voluptas magnam accusamus dicta et doloremque repellendus velit nesciunt quam, qui rerum? Hic quam ab iure cupiditate beatae magni odio sed enim, alias neque tempora ipsa saepe reiciendis incidunt similique nam laborum porro, doloremque debitis adipisci, sunt vitae! Aliquid illo sint laborum expedita eius voluptatibus, porro obcaecati voluptate nam repellendus. Porro corporis officia magni. Non fugiat suscipit delectus dolorum, corrupti nisi deserunt blanditiis, sapiente velit quidem est animi doloribus adipisci ex laborum voluptates ab magni perferendis aut odit itaque. Eum voluptas quas esse maxime porro, voluptatibus corporis rerum corrupti error quo, aut, magni vitae? Cum voluptatem officiis facilis, deserunt soluta nam temporibus repudiandae impedit delectus ab possimus id. Dicta quibusdam velit voluptates, assumenda illum voluptas esse excepturi impedit doloremque commodi nobis asperiores numquam eaque, officiis quod eius odit laborum sint sapiente obcaecati nihil maxime culpa, repellendus necessitatibus. Molestiae id voluptatibus porro?
                            </Typography>
                        </Grid>
                        <Grid size={{ md: 6, sm: 12 }} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                            <img src="./asset/image/about-lwr.jpg" alt="" style={{ width: "100%", borderRadius: "30px" }} />
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}

export default About;