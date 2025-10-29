import { API_URL } from "./Env";
// API creation for fetch logic
export const constructAPIurl = (q, type) => {
  let url = API_URL;

  if (type === "q") {
    url += `?q=${encodeURIComponent(q.trim())}`;
  } else if (type === "title") {
    url += `?title=${encodeURIComponent(q.trim())}`;
  } else if (type === "author") {
    url += `?author=${encodeURIComponent(q.trim())}`;
  }
  url += "&limit=100";
  return url;
};
