import axios from "axios";

const API = axios.create({
    baseURL: "https://cricbuzz-cricket.p.rapidapi.com",
    headers: {
        "x-rapidapi-key": "185c3f28a3mshb500612ee055edap1950acjsn44f864cf9109",
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
    },
});

export default API;