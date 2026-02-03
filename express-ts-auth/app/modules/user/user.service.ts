export const getProfile = async (userId: string) => {
  return {
    id: userId,
    name: "Test User",
    email: "test@example.com"
  };
};
