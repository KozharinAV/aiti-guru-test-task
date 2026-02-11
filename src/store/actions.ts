import { useDispatch } from "react-redux";
import { bindActionCreators } from "redux";
import { setCredentials, logout } from "@/store/slices/authSlice";
import type { AppDispatch } from "@/store/store";

const actions = {
  setCredentials,
  logout,
};

export const useActions = () => {
  return bindActionCreators(actions, useDispatch<AppDispatch>());
};
