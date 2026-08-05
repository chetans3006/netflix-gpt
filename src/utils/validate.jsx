export const checkValidateData = (email, password) => {
  const isEmailValid = /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(
    email,
  );
  const isPasswordValid =
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password);
  if (!isEmailValid) return "Please enter a valid email address.";
  if (!isPasswordValid)
    return "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number.";
  return null;
};
