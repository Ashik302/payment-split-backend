const { generateInviteLink } = require('../utils/generateInviteLink');
const transporter = require('../utils/email');



const inviteFriend = async (to, from, groupId) => {
    console.log(to, from)
    try {
        const inviteLink = generateInviteLink(to, groupId);

        // Email content
        const mailOptions = {
            to: to,
            subject: `You've been invited to join a group on Kharcha`,
            html: `
        <p>Hello,</p>
        <p><strong>${from}</strong> has invited you to join a group on <strong>Kharcha</strong>.</p>
        <p>Click the link below to accept the invitation:</p>
        <a href="${inviteLink}">${inviteLink}</a>
        <p>This link is secure and only valid for your email.</p>
        <br />
        <p>– Kharcha Team</p>
      `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        console.log(`Invite sent from ${from} to ${to}: ${inviteLink}`);

        return {
            message: "Invitation email sent successfully.",
            inviteLink,
        }
    } catch (error) {
        console.error("Error sending invitation:", error);
        return { message: "Failed to send invitation." }
    }
};

module.exports = { inviteFriend };
