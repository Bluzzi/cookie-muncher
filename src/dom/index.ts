import { getCookie } from "./get";
import { getAllCookies } from "./get-all";
import { removeCookie } from "./remove";
import { setCookie } from "./set";

export const domCookie = {
  getAll: getAllCookies,
  get: getCookie,
  set: setCookie,
  remove: removeCookie,
};
