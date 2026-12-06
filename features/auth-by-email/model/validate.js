const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value) {
  const email = String(value ?? "").trim();

  if (!email) {
    return "Email ünvanını daxil edin.";
  }

  if (!EMAIL_REGEX.test(email)) {
    return "Düzgün email formatı daxil edin (məsələn: ad@domain.com).";
  }

  return "";
}

export function validatePassword(value, options = {}) {
  const { minLength = 8, requireStrong = false } = options;
  const password = String(value ?? "");

  if (!password) {
    return "Şifrəni daxil edin.";
  }

  if (password.length < minLength) {
    return `Şifrə ən azı ${minLength} simvoldan ibarət olmalıdır.`;
  }

  if (requireStrong) {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);

    if (!hasUpper || !hasLower || !hasNumber) {
      return "Şifrədə ən azı bir böyük hərf, bir kiçik hərf və bir rəqəm olmalıdır.";
    }
  }

  return "";
}

export function validateName(value) {
  const name = String(value ?? "").trim();

  if (!name) {
    return "Ad və soyadınızı daxil edin.";
  }

  if (name.length < 2) {
    return "Ad ən azı 2 simvoldan ibarət olmalıdır.";
  }

  return "";
}

export function validateAuthForm(values = {}, mode = "login") {
  const errors = {};

  if (mode === "signup") {
    const hasNameField = "name" in values || "fullName" in values;
    if (hasNameField) {
      const rawName = "name" in values ? values.name : values.fullName;
      const nameError = validateName(rawName);
      if (nameError) errors.name = nameError;
    }
  }

  const emailError = validateEmail(values.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(values.password, {
    minLength: 8,
    requireStrong: mode === "signup",
  });
  if (passwordError) errors.password = passwordError;

  if (mode === "signup" && "confirmPassword" in values) {
    if (!values.confirmPassword) {
      errors.confirmPassword = "Şifrəni təkrar daxil edin.";
    } else if (values.password !== values.confirmPassword) {
      errors.confirmPassword = "Şifrələr uyğun gəlmir.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
