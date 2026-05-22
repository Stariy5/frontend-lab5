import axios from "axios";

const res = await axios.get("https://json.geoiplookup.io/", { validateStatus: () => true });
console.log(JSON.stringify(res.data, null, 2));