import Cookies from "js-cookie";

const useUserId = () => {
  const getUserId = () => {
    return Cookies.get("user_id") || null;
  };

  return { getUserId };
};

export default useUserId;
