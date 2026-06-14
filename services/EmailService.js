const { GOOGLE_FETCH_DNS_URL } = require("../config/env");
const { emailDisposables } = require("../utils/disposable");
const { SMTPPing } = require("../utils/mailbox");
const { emailRegex } = require("../utils/regex");
const { emailTypos } = require("../utils/typos");
const dns = require("dns").promises;
const _ = require("lodash");

class EmailService {
  constructor() {}

  validateRegex(email) {
    try {
      return emailRegex(email);
    } catch (error) {
      throw error;
    }
  }

  validateTypos(email) {
    try {
      const domain = email.split("@")[1];
      const findTypo = emailTypos[domain] || "";
      return {
        valid: !_.isEmpty(findTypo) ? false : true,
        message: !_.isEmpty(findTypo)
          ? `Likely typo (${domain}), suggested: ${findTypo}`
          : "No typo errors found",
      };
    } catch (error) {
      throw error;
    }
  }

  validateDisposable(email) {
    try {
      const domain = email.split("@")[1];
      const findDisposable = emailDisposables.includes(domain) || "";
      return findDisposable
        ? { valid: false, message: "Email domain is disposable or blacklisted" }
        : { valid: true, message: "Email is safe to use" };
    } catch (error) {
      throw error;
    }
  }

  async validateDNS(email) {
    try {
      const domain = email.split("@")[1];

      // not in use currently
      // // const response = await fetch(
      // //   `${GOOGLE_FETCH_DNS_URL}?name=${domain}&type=MX`,
      // // );
      // // const data = await response.json();

      // // if (!data?.Answer) {
      // //   data.Answer = [];
      // // }

      // // console.log(data);

      // // const hosts = data?.Answer?.map((div) =>
      // //   div.data.split(" ")[1].replace(/\.$/, ""),
      // // );

      const data = await dns.resolveMx(domain);
      const hosts = data.map((div) => div?.exchange);
      const hostFound = hosts[0] || null;

      return {
        valid: !_.isEmpty(hostFound) ? true : false,
        message: !_.isEmpty(hostFound)
          ? "Domain information found"
          : "No domain information found",
        host: hostFound,
      };
    } catch (error) {
      return {
        valid: false,
        message: error.message,
        host: null,
      };
    }
  }

  async validateMailBox(email, host) {
    try {
      return await SMTPPing(email, host);
    } catch (error) {
      throw error;
    }
  }

  async validateEmailChain(email) {
    try {
      email = email.toLowerCase();

      const payload = {
        valid: false,
        regex: { valid: false, message: "" },
        typos: { valid: false, message: "" },
        disposable: { valid: false, message: "" },
        dns: { valid: false, message: "" },
        mailbox: { valid: false, message: "" },
      };

      const isValidRegex = this.validateRegex(email);
      payload.regex = isValidRegex;
      if (!isValidRegex.valid) return payload;

      const typo = this.validateTypos(email);
      payload.typos = typo;
      if (!typo.valid) return payload;

      const isDisposable = this.validateDisposable(email);
      payload.disposable = isDisposable;
      if (!isDisposable.valid) return payload;

      const dnsRecord = await this.validateDNS(email);
      const host = dnsRecord.host;
      delete dnsRecord.host;
      payload.dns = dnsRecord;
      if (!dnsRecord.valid) return payload;

      const mailbox = await this.validateMailBox(email, host);
      payload.mailbox = mailbox;

      payload.valid = !Object.values(payload).some(
        (div) => div.valid === false,
      );

      return payload;
    } catch (error) {
      throw error;
    }
  }
}

const EmailServices = new EmailService();

module.exports = EmailServices;
