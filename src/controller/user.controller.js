const { inviteFriend } = require("../components/inviteUser");
const prisma = require("../prisma/client");
const { decodeToken } = require("../utils/decodeToken");
const { hashPassword, comparePassword, } = require("../utils/hash")

const getUser = async (req, res) => {
    console.log('sadas');

    const id = req.params;
    console.log(id)
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: id
            }
        });
        return res.json({ status: 200, message: "User loggedin Sucess", data: user })
    } catch (error) {
        console.log("Error in getting the data", error.message)
    }
}

const postUser = async (req, res) => {
    console.log(req.body)
    const { name, email, password, phone, token } = req.body;
    if (token) {
        const invite = decodeToken(token)
        console.log(invite)
    }

    try {
        const hashedPassword = await hashPassword(password)
        const user = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: hashedPassword,
                phone: phone,
            }
        })

        if (token) {
            const invite = decodeToken(token)
            console.log(invite)
            if (invite.inviterEmail) {
                await transporter.sendMail({
                    from: process.env.EMAIL_USER,
                    to: invite.inviterEmail,
                    subject: `🎉 ${user.name} just joined your group!`,
                    html: `
                <h2>Hey there!</h2>
                <p><strong>${user.name}</strong> has accepted your invite and joined your group.</p>
                <p>You can now collaborate and start splitting expenses together.</p>
                <br/>
                <p>– Splitwise Clone Team</p>
            `,
                });
            }
        }


        console.log('user registered sucessfully');
        return res.json(user)
    } catch (error) {
        console.log('error registering the user', error);
        return res.json(error)
    }
}
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    console.log("data", email, password)
    try {
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({ statusCode: 404, message: "User not found" });
        }

        const passwordStatus = await comparePassword(password, user.password);

        if (!passwordStatus) {
            return res.status(401).json({ statusCode: 401, message: "Invalid password" });
        }

        return res.status(200).json(user);

    } catch (error) {
        console.log("error logging in the user", error.message);
        return res.status(500).json({ statusCode: 500, message: "Internal server error" });
    }
}

const checkUser = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (user) {
            return res.status(200).json({
                exists: true,
                email: user.email,
                id: user.id,
                name: user.name, // or any field you want to return
            });
        } else {
            return res.status(200).json({ exists: false });
        }
    } catch (error) {
        console.error("ERROR checking the user", error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const inviteUser = async (req, res) => {
    const { to, from } = req.body;
    try {
        const invitation = await inviteFriend(to, from);
        console.log("this is invite details", invitation)
        return invitation;
    } catch (error) {
        console.log("Error sending the invitation", error)
    }
}

module.exports = { getUser, postUser, loginUser, checkUser, inviteUser };