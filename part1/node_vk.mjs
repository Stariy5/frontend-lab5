import axios from "axios";

const res = await axios.get("https://vk.com", { validateStatus: () => true });
console.log("status:", res.status);
console.log("content-type:", res.headers["content-type"]);
console.log(String(res.data).slice(0, 600));