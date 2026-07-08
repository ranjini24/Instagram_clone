export const setUser = (username) => {
  localStorage.setItem("user", username);
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? user : "Ranjini_R";
};

export const logout = () => {
  localStorage.removeItem("user");
};

