const { hashedPassword, comparePassword } = require('../helper/hashedPassword')
const sendEmailVerivicationOTP = require('../helper/sendEmail')
const jwt = require('jsonwebtoken')
const { OK, Bad_Request } = require('../helper/StatusCode')
const EmailVerifyModel = require('../model/otpModel')
const UserModel = require('../model/user')
const FeedbackModel = require('../model/feedback')
const BookModel = require('../model/book')
const cloudinary = require('../helper/cloudinary')
const DownloadModel = require('../model/download')
const path = require('path')
const fs = require('fs')

class AppController {
    async addUser(req, res) {
        try {
            const { fname, lname, mail, userid, pwd, profimg } = req.body
            if (!fname || !lname || !mail || !userid || !pwd || !profimg) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            // console.log(profimg)
            const base64Data = profimg.replace(/^data:.+;base64,/, "");
            const buffer = Buffer.from(base64Data, "base64");
            const uploadsDir = path.join(__dirname, "../..", "uploads");
            if (!fs.existsSync(uploadsDir)) {
                fs.mkdirSync(uploadsDir, { recursive: true });
            }
            const filename = `${userid}_profile.png`;
            const filePath = path.join(uploadsDir, filename);
            fs.writeFileSync(filePath, buffer);
            // req.file = {
            //     fieldname: "profimg",
            //     originalname: filename,
            //     mimetype: "image/png",
            //     path: filePath,
            //     size: buffer.length,
            // };
            // console.log('it', req.file)
            // console.log(filePath)
            const existingMail = await UserModel.findOne({ mail });
            if (existingMail) {
                return res.status(OK).json({ message: "E-Mail already exists" })
            }
            const existingUserId = await UserModel.findOne({ userid });
            if (existingUserId) {
                return res.status(OK).json({ message: "UserId already exists" })
            }
            const hashpassword = await hashedPassword(pwd)
            const userData = new UserModel({
                fname, lname, mail, userid, pwd: hashpassword
            })
            // if (profimg) {
            const result = await cloudinary.uploader.upload(filePath, { folder: "user" });
            userData.profimg = {
                url: result.secure_url,
                publicId: result.public_id
            };
            fs.unlinkSync(filePath)
            // }
            // else {
            //     console.log('nothing')
            // }
            const user = await userData.save()
            // return res.status(OK).json({ message: "User Added Successfully" })
            sendEmailVerivicationOTP(req, user)
            return res.status(OK).json({
                message: "User registered successfully and send otp please verify your email",
                data: user
            })
        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({
                message: "Internal server error",
                error: error.message
            })
        }
    }

    async VerifyEmail(req, res) {
        try {
            const { mail, otp } = req.body;
            // Check if all required fields are provided
            if (!mail || !otp) {
                return res.status(OK).json({ status: false, message: "All fields are required" });
            }
            const existingUser = await UserModel.findOne({ mail });

            // Check if email doesn't exists
            if (!existingUser) {
                return res.status(OK).json({ status: "failed", message: "Email doesn't exists" });
            }

            // Check if email is already verified
            if (existingUser.isVerified) {
                return res.status(OK).json({ status: false, message: "Email is already verified" });
            }
            // Check if there is a matching email verification OTP
            const emailVerification = await EmailVerifyModel.findOne({ userId: existingUser._id, otp });
            if (!emailVerification) {
                if (!existingUser.isVerified) {
                    // console.log(existingUser);
                    await sendEmailVerivicationOTP(req, existingUser);
                    return res.status(OK).json({ status: false, message: "Invalid OTP, new OTP sent to your email" });
                }
                return res.status(OK).json({ status: false, message: "Invalid OTP" });
            }
            // Check if OTP is expired
            const currentTime = new Date();
            // 15 * 60 * 1000 calculates the expiration period in milliseconds(15 minutes).
            const expirationTime = new Date(emailVerification.createdAt.getTime() + 15 * 60 * 1000);
            if (currentTime > expirationTime) {
                // OTP expired, send new OTP
                await sendEmailVerivicationOTP(req, existingUser);
                return res.status(OK).json({ status: "failed", message: "OTP expired, new OTP sent to your email" });
            }
            // OTP is valid and not expired, mark email as verified
            existingUser.isVerified = true;
            await existingUser.save();

            // Delete email verification document
            await EmailVerifyModel.deleteMany({ userId: existingUser._id });
            return res.status(200).json({ status: true, message: "Email verified successfully" });


        } catch (error) {
            console.error(error);
            res.status(500).json({ status: false, message: "Unable to verify email, please try again later" });
        }
    }

    async Login(req, res) {
        try {
            const { userid, pwd } = req.body;
            // console.log(userid)
            // console.log(pwd)
            if (!userid || !pwd) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const existingUser = await UserModel.findOne({ userid });
            // console.log('existingUser', existingUser);
            if (!existingUser) {
                return res.status(OK).json({ message: "UserId doesn`t exist" })
            }
            if (!existingUser.isVerified) {
                return res.status(OK).json({ message: "Please verify your email to login" })
            }
            if (!existingUser.isActive) {
                return res.status(OK).json({ message: "Your account is suspended. Please contact the admin." })
            }

            const isMatch = await comparePassword(pwd, existingUser.pwd)
            if (!isMatch) {
                return res.status(OK).json({ message: "Invalid credentials" })
            }
            const token = jwt.sign({
                _id: existingUser._id,
                name: existingUser.fname + " " + existingUser.lname,
                email: existingUser.mail,
            }, process.env.JWT_SECRET, { expiresIn: '5s' })

            res.cookie('token', token, { expiresIn: '5s' })

            return res.status(OK).json({
                message: "User logged in successfully",
                token: token,
                user: {
                    _id: existingUser._id,
                    name: existingUser.fname + " " + existingUser.lname,
                    mail: existingUser.mail,
                    userid: existingUser.userid,
                    subscribedTill: existingUser.subscribedTill
                }
            })

        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async userList(req, res) {
        try {
            const users = await UserModel.find()
            // console.log(users)
            return res.status(OK).json({
                message: "User fetched successfully",
                data: users
            })

        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async editUser(req, res) {
        try {
            const { id, fname, lname, mail, userid, pwd, profimg } = req.body
            const myuser = await UserModel.findOne({ _id: id })
            // console.log(myuser)
            if (!fname || !lname || !mail || !userid || !pwd) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const userData = {
                fname, lname, mail, userid, pwd
            }
            if (profimg) {
                if (myuser?.profimg?.length) {
                    for (const img of myuser.profimg) {
                        // Delete from Cloudinary
                        if (img.publicId) {
                            await cloudinary.uploader.destroy(img.publicId);
                        }
                    }

                    const base64Data = profimg.replace(/^data:.+;base64,/, "");
                    const buffer = Buffer.from(base64Data, "base64");
                    const uploadsDir = path.join(__dirname, "../..", "uploads");
                    if (!fs.existsSync(uploadsDir)) {
                        fs.mkdirSync(uploadsDir, { recursive: true });
                    }
                    const filename = `${userid}_profile.png`;
                    const filePath = path.join(uploadsDir, filename);
                    fs.writeFileSync(filePath, buffer);

                    const result = await cloudinary.uploader.upload(filePath, { folder: "user" });
                    userData.profimg = {
                        url: result.secure_url,
                        publicId: result.public_id
                    };
                    fs.unlinkSync(filePath)
                }
            }
            else {
                userData.profimg = myuser.profimg
            }
            const user = await UserModel.findByIdAndUpdate(id, userData)
            // return res.status(OK).json({ message: "User Added Successfully" })
            return res.status(OK).json({
                message: "User updated successfully",
                data: user
            })
        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({
                message: "Internal server error",
                error: error.message
            })
        }
    }

    async bookList(req, res) {
        try {
            const books = await BookModel.find({ isActive: true })
            // console.log(books)
            return res.status(OK).json({
                message: "Book fetched successfully",
                data: books
            })

        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async addFeedback(req, res) {
        try {
            const { fbname, fbmail, fbphone, fbsub, fbmessage } = req.body
            if (!fbname || !fbmail || !fbphone || !fbsub || !fbmessage) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const feedbackData = new FeedbackModel({
                fbname, fbmail, fbphone, fbsub, fbmessage
            })
            const feedback = await feedbackData.save()
            return res.status(OK).json({
                message: "Feedback submitted successfully",
                data: feedback
            })

        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async addDownload(req, res) {
        try {
            const { bookId, userId } = req.body
            if (!bookId || !userId) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const downloadData = new DownloadModel({
                bookId, userId
            })
            const download = await downloadData.save()
            return res.status(OK).json({
                message: "Book added to download successfully",
                data: download
            })
        } catch (error) {
            console.log(error)
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async downloadList(req, res) {
        try {
            const downloads = await DownloadModel.find()
            // console.log(downloads)
            return res.status(OK).json({
                message: "Download fetched successfully",
                data: downloads
            })

        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async deleteDownload(req, res) {
        try {
            const id = req.params.id
            const download = await DownloadModel.findByIdAndDelete(id)
            // console.log(download)
            return res.status(OK).json({
                message: "Download deleted successfully",
            })

        } catch (error) {
            console.log('error', error.message);
            return res.status(OK).json({ message: "Internal server error" })
        }
    }

    async addSubscription(req, res) {
        try {
            const { id, fname, lname, mail, userid, pwd, profimg, subscribedTill } = req.body
            if (!fname || !lname || !mail || !userid || !pwd || !profimg || !subscribedTill) {
                return res.status(OK).json({ message: "All fields are required" })
            }
            const userData = {
                fname, lname, mail, userid, pwd, profimg, subscribedTill
            }
            const user = await UserModel.findByIdAndUpdate(id, userData)
            // console.log(subscribedTill)
            // return res.status(OK).json({ message: "User Added Successfully" })
            return res.status(OK).json({
                message: "User subscribed successfully",
                data: subscribedTill
            })

        } catch (error) {
            console.log(error)
            return res.status(OK).json({ message: "Internal server error" })
        }
    }


}

module.exports = new AppController();