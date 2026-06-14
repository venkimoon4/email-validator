const { SMTPClient } = require("smtp-client");

const SMTPPing = async (email, host) => {
  try {
    const client = new SMTPClient({
      host: host,
      port: 25,
    });

    await client.connect();

    await client.greet({ hostname: "payinstacard.com" });

    await client.mail({ from: "otp@secure.payinstacard.com" });

    const rcpt = await client.rcpt({ to: email });

    await client.quit();

    return {
      valid: true,
      message: "Mailbox pinged successfully",
    };
  } catch (error) {
    return {
      valid: false,
      message: error.message,
    };
  }
};

module.exports = {
  SMTPPing,
};
