function emailRegex(email) {
  if (!email || typeof email !== "string") {
    return {
      valid: false,
      message: "Email is required",
    };
  }

  email = email.trim();

  if (email.length > 254) {
    return {
      valid: false,
      message: "Email is too long",
    };
  }

  if (/\s/.test(email)) {
    return {
      valid: false,
      message: "Email should not contain spaces",
    };
  }

  const atCount = (email.match(/@/g) || []).length;

  if (atCount === 0) {
    return {
      valid: false,
      message: "@ is missing",
    };
  }

  if (atCount > 1) {
    return {
      valid: false,
      message: "Multiple @ symbols are not allowed",
    };
  }

  const [localPart, domainPart] = email.split("@");

  if (!localPart) {
    return {
      valid: false,
      message: "Username before @ is missing",
    };
  }

  if (!domainPart) {
    return {
      valid: false,
      message: "Domain after @ is missing",
    };
  }

  if (!domainPart.includes(".")) {
    return {
      valid: false,
      message: "Domain extension is missing",
    };
  }

  if (domainPart.startsWith(".") || domainPart.endsWith(".")) {
    return {
      valid: false,
      message: "Invalid domain format",
    };
  }

  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!regex.test(email)) {
    return {
      valid: false,
      message: "Invalid email format",
    };
  }

  return {
    valid: true,
    message: "Email format is valid",
  };
}

module.exports = {
  emailRegex,
};
