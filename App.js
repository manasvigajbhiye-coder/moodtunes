import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const moods = [
  { id: "happy",     label: "Happy",     emoji: "☀️",  color: "#FFD93D", desc: "Uplifting & joyful vibes" },
  { id: "sad",       label: "Sad",       emoji: "🌧️",  color: "#74B9FF", desc: "Melancholic & reflective" },
  { id: "romantic",  label: "Romantic",  emoji: "🌹",  color: "#FD79A8", desc: "Love & tender moments" },
  { id: "energetic", label: "Energetic", emoji: "⚡",  color: "#00F5A0", desc: "High energy & pumped up" },
  { id: "calm",      label: "Calm",      emoji: "🌊",  color: "#A29BFE", desc: "Peaceful & serene" },
  { id: "angry",     label: "Angry",     emoji: "🔥",  color: "#FF6B6B", desc: "Intense & powerful" },
  { id: "focused",   label: "Focused",   emoji: "🎯",  color: "#55EFC4", desc: "Deep work & concentration" },
  { id: "nostalgic", label: "Nostalgic", emoji: "🍂",  color: "#FDCB6E", desc: "Throwback & memories" },
];

const songs = {
  happy: {
    english: [
      { title: "Happy", artist: "Pharrell Williams", duration: "3:53", youtubeId: "ZbZSe6N_BXs", spotifyId: "60nZcImufyMA1MKQY3dcCH" },
      { title: "Can't Stop the Feeling!", artist: "Justin Timberlake", duration: "3:56", youtubeId: "ru0K8uYEZWw", spotifyId: "1WkMMavIMc4JZ8cfMmxHkI" },
      { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", duration: "4:30", youtubeId: "OPf0YbXqDm0", spotifyId: "32OlwWuMpZ6b0aN2RZOeMS" },
      { title: "Good as Hell", artist: "Lizzo", duration: "2:39", youtubeId: "SmbmeOgGpas", spotifyId: "3sGEVFajqVHrfvKqiLRzNj" },
      { title: "Walking on Sunshine", artist: "Katrina & The Waves", duration: "3:55", youtubeId: "iPUmE-tne5U", spotifyId: "05wIrZSwuaVWhcv5FfqeH0" },
      { title: "Shake It Off", artist: "Taylor Swift", duration: "3:39", youtubeId: "nfWlot6h_JM", spotifyId: "0cqRj7pUJDkTCEsJkx8snD" },
    ],
    hindi: [
      { title: "Badtameez Dil", artist: "Pritam, Benny Dayal", duration: "3:41", youtubeId: "II2EO3Nw4m0", spotifyId: "5WckRuhmLuNBsVBXBiDYFj" },
      { title: "Gallan Goodiyaan", artist: "Yashita Sharma, Nakash Aziz", duration: "4:00", youtubeId: "m6GCT5bxJbQ", spotifyId: "0WbMK4wrZ1wFnNIgBA9EEk" },
      { title: "Balam Pichkari", artist: "Shalmali Kholgade, Vishal Dadlani", duration: "4:39", youtubeId: "rFjCaluLlhU", spotifyId: "4D7BCuvgdJlYvlX9mUOFwB" },
      { title: "Nagada Sang Dhol", artist: "Shreya Ghoshal, Osman Mir", duration: "5:00", youtubeId: "Swc7csOSOj0", spotifyId: "1wnYsxi6yj39DqVWsLHDdS" },
      { title: "London Thumakda", artist: "Labh Janjua, Sonu Kakkar", duration: "3:26", youtubeId: "uddmFQEFfbw", spotifyId: "3tMFqhPF83eAtHSBIAOFxl" },
      { title: "Kar Gayi Chull", artist: "Fazilpuria, Neha Kakkar", duration: "3:22", youtubeId: "Dl5XPmRH604", spotifyId: "6wWmMFHRYNFnBKvdKVNS97" },
    ],
  },
  sad: {
    english: [
      { title: "Someone Like You", artist: "Adele", duration: "4:45", youtubeId: "hLQl3WQQoQ0", spotifyId: "4kflIGfjdZJW4ot2ioixTB" },
      { title: "The Night We Met", artist: "Lord Huron", duration: "3:28", youtubeId: "KtlgYxa6BMU", spotifyId: "3hRV0jL3vUpRrcy398teAU" },
      { title: "Fix You", artist: "Coldplay", duration: "4:55", youtubeId: "k4V3Mo61fJM", spotifyId: "7LVHVU3tWfcxj5aiPFEW4Q" },
      { title: "All I Want", artist: "Kodaline", duration: "5:05", youtubeId: "nkqnX0Q2MNQ", spotifyId: "7o2CTH4ctstm8TNelqjb51" },
      { title: "Skinny Love", artist: "Bon Iver", duration: "3:58", youtubeId: "ssdgFoHLwnk", spotifyId: "4K2SXQkFNpMMfomIoocKWZ" },
      { title: "Let Her Go", artist: "Passenger", duration: "4:16", youtubeId: "RBumgq5yVrA", spotifyId: "0C9Jj7tSMkFGS1eCgEjxU5" },
    ],
    hindi: [
      { title: "Channa Mereya", artist: "Arijit Singh", duration: "4:49", youtubeId: "284Ov7ysmfA", spotifyId: "3NlBMjFN6GIuLTnXHMULSW" },
      { title: "Tujhe Bhula Diya", artist: "Mohit Chauhan, Shilpa Rao", duration: "4:45", youtubeId: "7JOiaMkJiI4", spotifyId: "6W2lFMDG2SblPMNL73hYmY" },
      { title: "Agar Tum Saath Ho", artist: "Arijit Singh, Alka Yagnik", duration: "5:42", youtubeId: "sK3oQSCCgk0", spotifyId: "2BrBdwpuq2QjXKIAMjGYuS" },
      { title: "Judaai", artist: "Arijit Singh, Rekha Bhardwaj", duration: "5:05", youtubeId: "C7Gus6eZeMg", spotifyId: "7GmIUhBN3bIa25E2vEGiuO" },
      { title: "Phir Le Aya Dil", artist: "Arijit Singh", duration: "4:58", youtubeId: "7zTBmTWGLiM", spotifyId: "3Nb3lGkTOKzXJHGHkYCTiy" },
      { title: "Kabhi Jo Baadal Barse", artist: "Arijit Singh", duration: "4:35", youtubeId: "gxsgUFSIo3s", spotifyId: "6nwkRoWN5p01ViTKHxWWZL" },
    ],
  },
  romantic: {
    english: [
      { title: "Perfect", artist: "Ed Sheeran", duration: "4:23", youtubeId: "2Vv-BfVoq4g", spotifyId: "0tgVpDi06FyKpA1z0VMD4v" },
      { title: "All of Me", artist: "John Legend", duration: "4:29", youtubeId: "450p7goxZqg", spotifyId: "3U4isOIWM3VvDubwSI3y7a" },
      { title: "Thinking Out Loud", artist: "Ed Sheeran", duration: "4:41", youtubeId: "lp-EO5I60KA", spotifyId: "34gCuhDGsG4bRPIf9bb02f" },
      { title: "A Thousand Years", artist: "Christina Perri", duration: "4:45", youtubeId: "rtOvBOTyX00", spotifyId: "6lanRgr6wXibZr8KgzXxBl" },
      { title: "Make You Feel My Love", artist: "Adele", duration: "3:32", youtubeId: "0put0_a--Ng", spotifyId: "71wgsNMlDRmO3dSbBN1vXy" },
      { title: "Can't Help Falling in Love", artist: "Elvis Presley", duration: "3:01", youtubeId: "vGJTaP6anOU", spotifyId: "44AyOl4qVkzS48vBsbNXaC" },
    ],
    hindi: [
      { title: "Tum Hi Ho", artist: "Arijit Singh", duration: "4:32", youtubeId: "IJq0yyWGTnA", spotifyId: "4qLHz2BEPZL4xRiRJ0LKWB" },
      { title: "Raabta", artist: "Arijit Singh", duration: "4:19", youtubeId: "D8TuLbBBiH8", spotifyId: "70gbuMHetulK0PxuHqHZ4f" },
      { title: "Tera Ban Jaunga", artist: "Akhil Sachdeva, Tulsi Kumar", duration: "3:43", youtubeId: "lv3SoScrk90", spotifyId: "6Gj5aHQsxFlkpvgJbbCQxT" },
      { title: "Pehla Nasha", artist: "Udit Narayan, Sadhana Sargam", duration: "5:49", youtubeId: "Sod5-KJWp6Q", spotifyId: "6X1IkVTqQ7kvMKLNMl6MaO" },
      { title: "Tere Bina", artist: "A.R. Rahman, Chinmayi", duration: "5:15", youtubeId: "VjMJABfRMQ0", spotifyId: "2PxJAOFQbNomWKOaYHMVbc" },
      { title: "Mere Haath Mein", artist: "Udit Narayan, Alka Yagnik", duration: "4:45", youtubeId: "Xn9dJXdtmAo", spotifyId: "2fEuEBq5pBi8ANkHnalg9j" },
    ],
  },
  energetic: {
    english: [
      { title: "Eye of the Tiger", artist: "Survivor", duration: "4:05", youtubeId: "btPJPFnesV4", spotifyId: "2HHtWyy5CgaQbC7XSoOb0e" },
      { title: "Lose Yourself", artist: "Eminem", duration: "5:26", youtubeId: "_Yhyp-_hX2s", spotifyId: "6tqNDDV3b1JvPzN0UOrb1o" },
      { title: "Thunderstruck", artist: "AC/DC", duration: "4:52", youtubeId: "v2AC41dglnM", spotifyId: "57uIHDSBLCQEKQzHqvBhqR" },
      { title: "Till I Collapse", artist: "Eminem", duration: "4:57", youtubeId: "ytQ5GCvMwGo", spotifyId: "5sBhEGwJvBfVPjIiuW8ynS" },
      { title: "POWER", artist: "Kanye West", duration: "4:52", youtubeId: "L53gjP-TtGE", spotifyId: "2gZUPNdnz5Y45eiGxpHGSc" },
      { title: "Runaway Baby", artist: "Bruno Mars", duration: "3:22", youtubeId: "9sP9tMRFCpw", spotifyId: "3OKj0gkMrBxSZpJjFY7D0G" },
    ],
    hindi: [
      { title: "Malhari", artist: "Vishal Dadlani", duration: "3:59", youtubeId: "l_MyUGq7pgs", spotifyId: "4pKO6kPgWjzRJtUqQJ5wuV" },
      { title: "Dhoom Machale", artist: "Sunidhi Chauhan", duration: "4:10", youtubeId: "kxE8jMGMVeQ", spotifyId: "2zYzyRzz6ZqKFkFxfzGYsJ" },
      { title: "Zinda", artist: "Siddharth Mahadevan", duration: "3:37", youtubeId: "5zGnGHzD1Ew", spotifyId: "7tNiFdmMO9lDPfRUyUBrXg" },
      { title: "Tune Maari Entriyaan", artist: "Vishal Dadlani, Benny Dayal", duration: "3:47", youtubeId: "Fmx-YpkWPLg", spotifyId: "6x1eMz4mJPlsZ5VT5XN8hn" },
      { title: "Kar Har Maidaan Fateh", artist: "Sukhwinder Singh", duration: "4:32", youtubeId: "xqYgDqGbVls", spotifyId: "2hMkiH1PkmLfD7GDpPiOaG" },
      { title: "Sultan", artist: "Sukhwinder Singh", duration: "4:11", youtubeId: "1Pw-3uNAP0I", spotifyId: "5n5m1bxFyYhiDjh1Aq7v2V" },
    ],
  },
  calm: {
    english: [
      { title: "Clair de Lune", artist: "Debussy", duration: "4:22", youtubeId: "WNcsUNKlAKw", spotifyId: "0c9bgFAuJxDjNzlWoHxdaO" },
      { title: "Experience", artist: "Ludovico Einaudi", duration: "5:15", youtubeId: "hN_q-_nGv4U", spotifyId: "1bQPmB4MFdZnM9SKlIFOZH" },
      { title: "Weightless", artist: "Marconi Union", duration: "8:09", youtubeId: "UfcAVejslrU", spotifyId: "4kfnFYGaPlXmpVRCLLbDe9" },
      { title: "River Flows in You", artist: "Yiruma", duration: "3:39", youtubeId: "7maJOI3QMu0", spotifyId: "0GUtmVBkW7ZTqhxY0SjdCG" },
      { title: "Gymnopédie No. 1", artist: "Erik Satie", duration: "3:03", youtubeId: "S-Xm7s9eGxU", spotifyId: "5NGtFXVpXSvwunEIGeviY3" },
      { title: "Breathe (2 AM)", artist: "Anna Nalick", duration: "4:17", youtubeId: "0R4bPAnkVkc", spotifyId: "3hRV0jL3vUpRrcy398teAU" },
    ],
    hindi: [
      { title: "Kun Faya Kun", artist: "A.R. Rahman, Javed Ali", duration: "7:52", youtubeId: "T94PHkCPSiQ", spotifyId: "2ZhbGfz9BbGZMpQ47Mef2c" },
      { title: "Sunn Raha Hai", artist: "Ankit Tiwari", duration: "4:38", youtubeId: "pzMTwrVFHBs", spotifyId: "33mFHnvvTJlGRxXhv2eMGG" },
      { title: "Ik Vaari Aa", artist: "Arijit Singh", duration: "4:49", youtubeId: "vlEzMAsNBKE", spotifyId: "4vFWVRBWp0xKAFcS4KfxvI" },
      { title: "Luka Chuppi", artist: "A.R. Rahman, Lata Mangeshkar", duration: "6:10", youtubeId: "4Lo7V93TORY", spotifyId: "5dxVBJOVv0hBkVMflj5UZL" },
      { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh", duration: "4:28", youtubeId: "6FURuLYrR_Q", spotifyId: "3JiKiexPYbBJQXRWr7lhFD" },
      { title: "Tujhse Naraaz Nahi", artist: "Lata Mangeshkar", duration: "4:55", youtubeId: "w-4cOSJKIEA", spotifyId: "5gzO3PO5yXGsaF4dRsxbDk" },
    ],
  },
  angry: {
    english: [
      { title: "Break Stuff", artist: "Limp Bizkit", duration: "2:46", youtubeId: "ZpUYjpKg9KY", spotifyId: "6A4xNNiD9NuEiYVrMDAEfI" },
      { title: "In the End", artist: "Linkin Park", duration: "3:36", youtubeId: "eVTXPUF4Oz4", spotifyId: "60a0Rd6pjrkxjPbaKzXjfq" },
      { title: "Killing in the Name", artist: "Rage Against the Machine", duration: "5:14", youtubeId: "bWXazVeeDqQ", spotifyId: "59WN2psjkt1tyaxjspN8fp" },
      { title: "Numb", artist: "Linkin Park", duration: "3:05", youtubeId: "kXYiU_JCYtU", spotifyId: "3ZOEytgrvLwQaqXreDs2Jx" },
      { title: "Down with the Sickness", artist: "Disturbed", duration: "4:37", youtubeId: "sSMGKR7Gi98", spotifyId: "3WJcKWfqzCGvBLPRY9tNKN" },
      { title: "Given Up", artist: "Linkin Park", duration: "3:09", youtubeId: "0xyxtzD54eM", spotifyId: "3n3E3nj5OJBV4t3RMaHEzV" },
    ],
    hindi: [
      { title: "Sadda Haq", artist: "Mohit Chauhan", duration: "4:39", youtubeId: "QKKYJMuSTGg", spotifyId: "2C6LzMMsMlHNq3VzNnfQIV" },
      { title: "Deva Shree Ganesha", artist: "Vishal Dadlani", duration: "3:47", youtubeId: "1j52KQBR4sQ", spotifyId: "1JzHneDQAFsFzRyJkIHD2J" },
      { title: "Dangal Title Track", artist: "Daler Mehndi", duration: "4:18", youtubeId: "sKZPMySBjQE", spotifyId: "0ZMCqPFr0BKQB8JkOX6O8n" },
      { title: "Toofan", artist: "Vishal Dadlani, Shekhar Ravjiani", duration: "3:54", youtubeId: "7W44JvUKiZ0", spotifyId: "7L9oPTRfHZkEJv7lcL5kf9" },
      { title: "Sher Khul Gaye", artist: "Sukhwinder Singh", duration: "3:48", youtubeId: "L-jNSMmHTvI", spotifyId: "3ZvnxwqiWbE8P6H5P6qJrz" },
      { title: "Sultan Title Track", artist: "Sukhwinder Singh", duration: "4:11", youtubeId: "1Pw-3uNAP0I", spotifyId: "5n5m1bxFyYhiDjh1Aq7v2V" },
    ],
  },
  focused: {
    english: [
      { title: "Time", artist: "Hans Zimmer", duration: "4:35", youtubeId: "RxabLA7UQ9k", spotifyId: "6ZFbXIJkuI1dVNWvzJzown" },
      { title: "Strobe", artist: "deadmau5", duration: "10:37", youtubeId: "tKi9Z-f6qX4", spotifyId: "5ksRONqssB7BR161NTtJAX" },
      { title: "Interstellar Theme", artist: "Hans Zimmer", duration: "3:43", youtubeId: "UDVtMYqUAyw", spotifyId: "7kJXmqSoAFYvPiLBoBDhFO" },
      { title: "Comptine d'un autre été", artist: "Yann Tiersen", duration: "2:22", youtubeId: "j_CNqb1VeSo", spotifyId: "1u8c2t2Cy7UBoG4ArRcF5g" },
      { title: "Lo-Fi Hip Hop Mix", artist: "ChilledCow", duration: "60:00", youtubeId: "5qap5aO4i9A", spotifyId: "37i9dQZF1DX8Uebhn9wzrS" },
      { title: "Brain Power", artist: "Noma", duration: "7:27", youtubeId: "aGSKrC7dGcY", spotifyId: "1lCRw5FEZ1gPDNPzy1K4zW" },
    ],
    hindi: [
      { title: "Kun Faya Kun", artist: "A.R. Rahman, Javed Ali", duration: "7:52", youtubeId: "T94PHkCPSiQ", spotifyId: "2ZhbGfz9BbGZMpQ47Mef2c" },
      { title: "Roja Theme", artist: "A.R. Rahman", duration: "4:01", youtubeId: "cLcJoCBaGbA", spotifyId: "2EsBHiSr6KJHlJZaFZFBKL" },
      { title: "Kehna Hi Kya", artist: "A.R. Rahman, Kavita Krishnamurthy", duration: "5:11", youtubeId: "O4C9h4DEwrY", spotifyId: "7cKVa9NFlkMJEjH0rPiTDQ" },
      { title: "Dil Se Re", artist: "A.R. Rahman, Udit Narayan", duration: "5:39", youtubeId: "HHRijkXlKeg", spotifyId: "2ZiBnEXG9gBqZVGzLGlOsZ" },
      { title: "Mora Piya", artist: "Rahat Fateh Ali Khan", duration: "5:04", youtubeId: "8MhGEz9JTIA", spotifyId: "1LNYUJNtE8QpgPnX3QMqnE" },
      { title: "Naina", artist: "Shankar-Ehsaan-Loy", duration: "5:26", youtubeId: "f5LpLVj2WOM", spotifyId: "0QQvMdXOcEEeHfnYkiLymR" },
    ],
  },
  nostalgic: {
    english: [
      { title: "Summer of '69", artist: "Bryan Adams", duration: "3:34", youtubeId: "9f06QZCVUHg", spotifyId: "50megaIHNrFBYoGdQsPoNA" },
      { title: "Hotel California", artist: "Eagles", duration: "6:30", youtubeId: "BciS5krYL80", spotifyId: "40riOy7x9W7GXjyGp4pjAv" },
      { title: "Bohemian Rhapsody", artist: "Queen", duration: "5:54", youtubeId: "fJ9rUzIMcZQ", spotifyId: "7tFiyTwD0nx5a1eklYtX2J" },
      { title: "Take Me Home Country Roads", artist: "John Denver", duration: "3:13", youtubeId: "1vrEljMfXYo", spotifyId: "0CCMMKFzHs1HaRvjB5odHB" },
      { title: "Don't Stop Believin'", artist: "Journey", duration: "4:11", youtubeId: "1k8craCGpgs", spotifyId: "4bHsxqR3GMqZcrvtQLDVij" },
      { title: "Sweet Home Alabama", artist: "Lynyrd Skynyrd", duration: "4:44", youtubeId: "ye5BuYf8q4o", spotifyId: "7yCPMFPFNWHWQDyOaEFmGX" },
    ],
    hindi: [
      { title: "Purani Jeans", artist: "Ali Haider", duration: "5:12", youtubeId: "r6gMNaOXblw", spotifyId: "3z6VFdcvIlXF0N0gVr9bZQ" },
      { title: "Ek Ladki Ko Dekha", artist: "Kumar Sanu", duration: "5:45", youtubeId: "OevOHlRXrJQ", spotifyId: "1lFPpfJxh40ZevRi1MlKej" },
      { title: "Yeh Dosti Hum Nahi Todenge", artist: "Kishore Kumar, Manna Dey", duration: "4:55", youtubeId: "SdBmKfqsQP8", spotifyId: "4kXBFJYQKRX3mFjXS7JYoK" },
      { title: "Aanewala Pal Jaanewala Hai", artist: "Kishore Kumar", duration: "4:21", youtubeId: "7VBuQqnJN2A", spotifyId: "1WRqJJW4BKk9bIrQzPqr1f" },
      { title: "Kabhi Kabhi Mere Dil Mein", artist: "Lata Mangeshkar, Mukesh", duration: "5:55", youtubeId: "rBpLWAcpL04", spotifyId: "7bkl1vEFCLMgNMJI1FPGaF" },
      { title: "Tere Mere Beech Mein", artist: "S.P. Balasubrahmanyam", duration: "5:01", youtubeId: "hNHLh8qPLTU", spotifyId: "5gzO3PO5yXGsaF4dRsxbDk" },
    ],
  },
};

// ─── STORAGE HELPERS ──────────────────────────────────────────────────────────
const getUsers = () => JSON.parse(localStorage.getItem("mt_users") || "{}");
const saveUsers = (u) => localStorage.setItem("mt_users", JSON.stringify(u));
const getSession = () => JSON.parse(localStorage.getItem("mt_session") || "null");
const saveSession = (s) => localStorage.setItem("mt_session", JSON.stringify(s));
const clearSession = () => localStorage.removeItem("mt_session");
const getUserData = (email) => JSON.parse(localStorage.getItem(`mt_data_${email}`) || '{"history":[],"favorites":[]}');
const saveUserData = (email, data) => localStorage.setItem(`mt_data_${email}`, JSON.stringify(data));

// ─── PARTICLES ────────────────────────────────────────────────────────────────
const PARTICLES = Array.from({ length: 25 }, (_, i) => ({
  id: i, size: Math.random() * 5 + 2,
  x: Math.random() * 100, y: Math.random() * 100,
  delay: Math.random() * 4, dur: Math.random() * 6 + 4,
}));

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const G = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:#09090f;}
::-webkit-scrollbar-thumb{background:#2a2a3a;border-radius:2px;}
body{overflow-x:hidden;}
@keyframes float{0%,100%{transform:translateY(0) rotate(0deg);opacity:.12;}50%{transform:translateY(-35px) rotate(180deg);opacity:.3;}}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
@keyframes shimmer{0%{background-position:-200% center;}100%{background-position:200% center;}}
@keyframes pulse{0%,100%{transform:scale(1);opacity:.7;}50%{transform:scale(1.05);opacity:1;}}
@keyframes eq{0%,100%{height:6px;}50%{height:22px;}}
@keyframes spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
@keyframes slideIn{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
@keyframes pop{0%{transform:scale(.8);opacity:0;}100%{transform:scale(1);opacity:1;}}
.fade-up{animation:fadeUp .5s ease both;}
.song-row{transition:all .2s ease;cursor:pointer;position:relative;overflow:hidden;}
.song-row::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--mc,#fff);transform:scaleY(0);transition:transform .2s ease;border-radius:0 2px 2px 0;}
.song-row:hover::before{transform:scaleY(1);}
.song-row:hover{background:rgba(255,255,255,.05)!important;}
.nav-item{cursor:pointer;transition:all .2s ease;border-radius:12px;padding:10px 14px;display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:#555;}
.nav-item:hover{background:rgba(255,255,255,.06);color:#aaa;}
.nav-item.active{background:rgba(255,255,255,.08);color:#fff;}
.mood-card{cursor:pointer;transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s ease;border-radius:18px;padding:20px 16px;}
.mood-card:hover{transform:translateY(-5px) scale(1.04);}
.btn{cursor:pointer;border:none;font-family:'Outfit',sans-serif;font-weight:600;transition:all .2s ease;}
.btn:hover{transform:scale(1.03);}
.btn:active{transform:scale(.97);}
.inp{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:13px 16px;color:#fff;font-family:'Outfit',sans-serif;font-size:14px;outline:none;width:100%;transition:border .2s;}
.inp:focus{border-color:rgba(255,255,255,.3);}
.inp::placeholder{color:#444;}
.tag{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:20px;font-size:12px;font-weight:600;}
`;

// ─── SIGN IN / SIGN UP ────────────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = () => {
    setErr("");
    const users = getUsers();
    if (mode === "signup") {
      if (!form.name.trim()) return setErr("Please enter your name.");
      if (!form.email.includes("@")) return setErr("Enter a valid email.");
      if (form.password.length < 6) return setErr("Password must be 6+ characters.");
      if (users[form.email]) return setErr("Email already registered.");
      users[form.email] = { name: form.name.trim(), email: form.email, password: form.password };
      saveUsers(users);
      const session = { name: form.name.trim(), email: form.email };
      saveSession(session);
      setLoading(true);
      setTimeout(() => onLogin(session), 600);
    } else {
      if (!users[form.email]) return setErr("Account not found.");
      if (users[form.email].password !== form.password) return setErr("Incorrect password.");
      const session = { name: users[form.email].name, email: form.email };
      saveSession(session);
      setLoading(true);
      setTimeout(() => onLogin(session), 600);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#09090f", fontFamily: "'Outfit',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
      {PARTICLES.map(p => (
        <div key={p.id} style={{ position: "fixed", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, borderRadius: "50%", background: "#7c6fcd", opacity: .1, animation: `float ${p.dur}s ${p.delay}s ease-in-out infinite`, pointerEvents: "none" }} />
      ))}
      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 0%,#7c6fcd18,transparent 60%)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1, animation: "pop .4s ease" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🎵</div>
          <h1 style={{ fontSize: 32, fontWeight: 900, background: "linear-gradient(135deg,#a78bfa,#f0abfc,#a78bfa)", backgroundSize: "200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 3s linear infinite" }}>MoodTunes</h1>
          <p style={{ color: "#444", fontSize: 13, marginTop: 6 }}>Your mood, your music.</p>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 24, padding: "32px 28px" }}>
          {/* Tab toggle */}
          <div style={{ display: "flex", background: "rgba(255,255,255,.05)", borderRadius: 12, padding: 4, marginBottom: 28 }}>
            {["login", "signup"].map(m => (
              <button key={m} className="btn" onClick={() => { setMode(m); setErr(""); }} style={{ flex: 1, padding: "9px 0", borderRadius: 9, fontSize: 13, background: mode === m ? "rgba(167,139,250,.25)" : "transparent", color: mode === m ? "#a78bfa" : "#555", border: mode === m ? "1px solid rgba(167,139,250,.3)" : "1px solid transparent" }}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <div style={{ animation: "fadeUp .3s ease" }}>
                <label style={{ fontSize: 12, color: "#666", marginBottom: 6, display: "block" }}>Your Name</label>
                <input className="inp" placeholder="e.g. Rahul Sharma" value={form.name} onChange={set("name")} />
              </div>
            )}
            <div>
              <label style={{ fontSize: 12, color: "#666", marginBottom: 6, display: "block" }}>Email Address</label>
              <input className="inp" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} onKeyDown={e => e.key === "Enter" && submit()} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#666", marginBottom: 6, display: "block" }}>Password</label>
              <input className="inp" type="password" placeholder="••••••••" value={form.password} onChange={set("password")} onKeyDown={e => e.key === "Enter" && submit()} />
            </div>

            {err && <div style={{ color: "#ff6b6b", fontSize: 13, background: "rgba(255,107,107,.1)", border: "1px solid rgba(255,107,107,.2)", borderRadius: 10, padding: "10px 14px", animation: "fadeUp .2s ease" }}>{err}</div>}

            <button className="btn" onClick={submit} disabled={loading} style={{ marginTop: 6, padding: "14px", borderRadius: 14, fontSize: 15, background: loading ? "rgba(167,139,250,.3)" : "linear-gradient(135deg,#a78bfa,#c084fc)", color: "#fff", boxShadow: "0 6px 24px rgba(167,139,250,.3)" }}>
              {loading ? "✦ Entering..." : mode === "login" ? "Sign In →" : "Create Account →"}
            </button>
          </div>

          <p style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#444" }}>
            {mode === "login" ? "No account? " : "Already have one? "}
            <span style={{ color: "#a78bfa", cursor: "pointer" }} onClick={() => { setMode(mode === "login" ? "signup" : "login"); setErr(""); }}>
              {mode === "login" ? "Sign up free" : "Sign in"}
            </span>
          </p>
        </div>
        <p style={{ textAlign: "center", marginTop: 16, fontSize: 11, color: "#2a2a3a" }}>Data stored locally in your browser.</p>
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ user, activePage, setPage, onLogout, moodColor }) {
  const nav = [
    { id: "dashboard", icon: "◈", label: "Dashboard" },
    { id: "discover", icon: "♫", label: "Discover" },
    { id: "suggestions", icon: "✦", label: "For You" },
    { id: "history", icon: "⏱", label: "History" },
  ];
  return (
    <div style={{ width: 220, background: "rgba(255,255,255,.02)", borderRight: "1px solid rgba(255,255,255,.05)", display: "flex", flexDirection: "column", padding: "24px 14px", flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 10px", marginBottom: 32 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: moodColor ? `${moodColor}33` : "rgba(167,139,250,.2)", border: `1px solid ${moodColor || "#a78bfa"}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, transition: "all .5s" }}>🎵</div>
        <span style={{ fontWeight: 800, fontSize: 17, background: "linear-gradient(135deg,#a78bfa,#f0abfc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>MoodTunes</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1 }}>
        <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: "#333", marginBottom: 8, paddingLeft: 14 }}>MENU</p>
        {nav.map(n => (
          <div key={n.id} className={`nav-item ${activePage === n.id ? "active" : ""}`} onClick={() => setPage(n.id)} style={{ color: activePage === n.id ? "#fff" : "#555", background: activePage === n.id ? `${moodColor || "#a78bfa"}18` : "transparent", borderLeft: activePage === n.id ? `2px solid ${moodColor || "#a78bfa"}` : "2px solid transparent", borderRadius: "0 12px 12px 0", marginLeft: -2 }}>
            <span style={{ fontSize: 16, color: activePage === n.id ? moodColor || "#a78bfa" : "#444" }}>{n.icon}</span>
            {n.label}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,.05)", paddingTop: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 12, marginBottom: 8 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg,${moodColor || "#a78bfa"},#f0abfc)`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: "#000", flexShrink: 0 }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 13, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
            <div style={{ fontSize: 11, color: "#444", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.email}</div>
          </div>
        </div>
        <button className="btn" onClick={onLogout} style={{ width: "100%", padding: "9px", borderRadius: 12, fontSize: 13, background: "rgba(255,107,107,.1)", color: "#ff6b6b", border: "1px solid rgba(255,107,107,.15)" }}>Sign Out</button>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ user, userData, moodColor, setPage }) {
  const topMood = (() => {
    const counts = {};
    userData.history.forEach(h => { counts[h.mood] = (counts[h.mood] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  })();
  const topMoodData = topMood ? moods.find(m => m.id === topMood[0]) : null;
  const recentHistory = userData.history.slice(-5).reverse();
  const totalSongs = userData.history.length;
  const favCount = userData.favorites.length;
  const streakDays = Math.min(totalSongs, 7);

  const statCards = [
    { label: "Songs Played", value: totalSongs, icon: "♫", color: "#a78bfa" },
    { label: "Favourites", value: favCount, icon: "♥", color: "#FD79A8" },
    { label: "Day Streak", value: streakDays, icon: "🔥", color: "#FFD93D" },
    { label: "Moods Tried", value: new Set(userData.history.map(h => h.mood)).size, icon: "✦", color: "#00F5A0" },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div style={{ padding: "32px 28px", maxWidth: 860, animation: "fadeUp .4s ease" }}>
      {/* Greeting */}
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "#555", fontSize: 13, marginBottom: 4 }}>{greeting} 👋</p>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>Welcome back, {user.name.split(" ")[0]}!</h2>
        <p style={{ color: "#444", fontSize: 14, marginTop: 6 }}>
          {totalSongs === 0 ? "Start exploring music by your mood →" : `You've played ${totalSongs} song${totalSongs !== 1 ? "s" : ""} so far.`}
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 14, marginBottom: 32 }}>
        {statCards.map((s, i) => (
          <div key={s.label} style={{ background: `${s.color}10`, border: `1px solid ${s.color}22`, borderRadius: 18, padding: "20px 18px", animation: `fadeUp .4s ease ${i * .08}s both` }}>
            <div style={{ fontSize: 22, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Top Mood */}
        <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 18, padding: 22 }}>
          <p style={{ fontSize: 12, color: "#444", marginBottom: 14, fontWeight: 600, letterSpacing: ".06em" }}>TOP MOOD</p>
          {topMoodData ? (
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: `${topMoodData.color}22`, border: `1px solid ${topMoodData.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{topMoodData.emoji}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18, color: topMoodData.color }}>{topMoodData.label}</div>
                <div style={{ fontSize: 12, color: "#555" }}>{topMood[1]} session{topMood[1] !== 1 ? "s" : ""}</div>
              </div>
            </div>
          ) : (
            <div style={{ color: "#333", fontSize: 13 }}>Play some songs to see your top mood!</div>
          )}
        </div>

        {/* Quick Start */}
        <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 18, padding: 22 }}>
          <p style={{ fontSize: 12, color: "#444", marginBottom: 14, fontWeight: 600, letterSpacing: ".06em" }}>QUICK START</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {moods.slice(0, 4).map(m => (
              <div key={m.id} onClick={() => setPage("discover")} className="tag" style={{ background: `${m.color}15`, border: `1px solid ${m.color}33`, color: m.color, cursor: "pointer", transition: "all .2s" }}>
                {m.emoji} {m.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      {recentHistory.length > 0 && (
        <div style={{ marginTop: 20, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 18, padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: "#444", fontWeight: 600, letterSpacing: ".06em" }}>RECENT ACTIVITY</p>
            <span onClick={() => setPage("history")} style={{ fontSize: 12, color: "#a78bfa", cursor: "pointer" }}>View all →</span>
          </div>
          {recentHistory.map((h, i) => {
            const m = moods.find(x => x.id === h.mood);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < recentHistory.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${m?.color || "#888"}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{m?.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{h.title}</div>
                  <div style={{ fontSize: 11, color: "#555" }}>{h.artist}</div>
                </div>
                <div style={{ fontSize: 11, color: "#333" }}>{h.time}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── DISCOVER ─────────────────────────────────────────────────────────────────
function Discover({ platform, setPlatform, language, setLanguage, moodColor, setMoodColor, onPlay, userData }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [hoveredSong, setHoveredSong] = useState(null);
  const [activeSong, setActiveSong] = useState(null);
  const listRef = useRef(null);

  const currentMood = moods.find(m => m.id === selectedMood);
  const currentSongs = selectedMood ? (songs[selectedMood]?.[language] || []) : [];
  const favorites = userData.favorites;

  const handleMoodSelect = (moodId) => {
    setSelectedMood(moodId);
    const m = moods.find(x => x.id === moodId);
    setMoodColor(m?.color || null);
    setActiveSong(null);
    setTimeout(() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  };

  const playSong = (song) => {
    setActiveSong(song.title);
    const url = platform === "spotify"
      ? `https://open.spotify.com/track/${song.spotifyId}`
      : `https://www.youtube.com/watch?v=${song.youtubeId}`;
    window.open(url, "_blank");
    onPlay({ ...song, mood: selectedMood, platform, language, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
  };

  return (
    <div style={{ padding: "28px", maxWidth: 860, animation: "fadeUp .4s ease" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>Discover by Mood</h2>
      <p style={{ color: "#444", fontSize: 13, marginBottom: 24 }}>Pick how you feel and we'll set the vibe.</p>

      {/* Controls */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 26 }}>
        {[{ id: "hindi", label: "🇮🇳 Hindi", accent: "#FF9933" }, { id: "english", label: "🌍 English", accent: "#7c6fcd" }].map(l => (
          <button key={l.id} className="btn" onClick={() => { setLanguage(l.id); setActiveSong(null); }} style={{ padding: "9px 18px", borderRadius: 30, fontSize: 12, background: language === l.id ? l.accent : "rgba(255,255,255,.06)", color: language === l.id ? "#fff" : "#555", border: `1px solid ${language === l.id ? "transparent" : "#ffffff12"}`, boxShadow: language === l.id ? `0 4px 16px ${l.accent}44` : "none" }}>{l.label}</button>
        ))}
        <div style={{ width: 1, background: "rgba(255,255,255,.08)", margin: "0 4px" }} />
        {[{ id: "youtube", label: "▶ YouTube", accent: "#FF0000" }, { id: "spotify", label: "♫ Spotify", accent: "#1DB954" }].map(p => (
          <button key={p.id} className="btn" onClick={() => setPlatform(p.id)} style={{ padding: "9px 18px", borderRadius: 30, fontSize: 12, background: platform === p.id ? p.accent : "rgba(255,255,255,.06)", color: platform === p.id ? "#fff" : "#555", border: `1px solid ${platform === p.id ? "transparent" : "#ffffff12"}`, boxShadow: platform === p.id ? `0 4px 16px ${p.accent}44` : "none" }}>{p.label}</button>
        ))}
      </div>

      {/* Mood grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 12, marginBottom: 32 }}>
        {moods.map((mood, i) => (
          <div key={mood.id} className="mood-card" onClick={() => handleMoodSelect(mood.id)} style={{ animation: `fadeUp .4s ease ${i * .06}s both`, background: selectedMood === mood.id ? `${mood.color}22` : "rgba(255,255,255,.03)", border: `1px solid ${selectedMood === mood.id ? mood.color + "55" : "rgba(255,255,255,.07)"}`, boxShadow: selectedMood === mood.id ? `0 8px 28px ${mood.color}25` : "none" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{mood.emoji}</div>
            <div style={{ fontWeight: 700, fontSize: 14, color: selectedMood === mood.id ? mood.color : "#ddd" }}>{mood.label}</div>
            <div style={{ fontSize: 11, color: "#444", marginTop: 3 }}>{mood.desc}</div>
          </div>
        ))}
      </div>

      {/* Song list */}
      {selectedMood && (
        <div ref={listRef} style={{ animation: "fadeUp .4s ease" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${currentMood.color}22`, border: `1px solid ${currentMood.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{currentMood.emoji}</div>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: currentMood.color }}>{currentMood.label} Vibes</h3>
              <p style={{ fontSize: 12, color: "#444" }}>{currentSongs.length} tracks · {language === "hindi" ? "🇮🇳 Hindi" : "🌍 English"} · Opens on {platform === "youtube" ? "YouTube" : "Spotify"}</p>
            </div>
          </div>

          <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 18, overflow: "hidden" }}>
            {currentSongs.map((song, i) => {
              const isFav = favorites.some(f => f.title === song.title && f.artist === song.artist);
              return (
                <div key={song.title} className="song-row" style={{ "--mc": currentMood.color, display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderBottom: i < currentSongs.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none", background: activeSong === song.title ? `${currentMood.color}10` : "transparent" }}
                  onMouseEnter={() => setHoveredSong(song.title)} onMouseLeave={() => setHoveredSong(null)} onClick={() => playSong(song)}>
                  <div style={{ width: 26, textAlign: "center", flexShrink: 0 }}>
                    {activeSong === song.title
                      ? <div style={{ display: "flex", alignItems: "flex-end", height: 22 }}>{[0, .15, .3].map((d, k) => <div key={k} style={{ width: 3, background: currentMood.color, borderRadius: 2, margin: "0 1px", animation: `eq .8s ${d}s ease-in-out infinite` }} />)}</div>
                      : <span style={{ fontSize: 12, color: "#333", fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</span>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: activeSong === song.title ? currentMood.color : "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{song.title}</div>
                    <div style={{ fontSize: 12, color: "#444", marginTop: 2 }}>{song.artist}</div>
                  </div>
                  {isFav && <span style={{ fontSize: 12, color: "#FD79A8" }}>♥</span>}
                  <div style={{ fontSize: 12, color: "#333", flexShrink: 0 }}>{song.duration}</div>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: hoveredSong === song.title || activeSong === song.title ? currentMood.color : "rgba(255,255,255,.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: hoveredSong === song.title || activeSong === song.title ? "#000" : "#555", flexShrink: 0, transition: "all .2s", boxShadow: hoveredSong === song.title ? `0 0 14px ${currentMood.color}55` : "none" }}>
                    {platform === "spotify" ? "♫" : "▶"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SUGGESTIONS ─────────────────────────────────────────────────────────────
function Suggestions({ userData, platform, language, onPlay, onFavorite }) {
  const favorites = userData.favorites;

  // Build smart suggestions from history
  const suggestedMoods = (() => {
    if (userData.history.length === 0) return moods.slice(0, 4);
    const counts = {};
    userData.history.forEach(h => { counts[h.mood] = (counts[h.mood] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([id]) => id);
    const top = sorted.slice(0, 2);
    const others = moods.filter(m => !top.includes(m.id)).slice(0, 2).map(m => m.id);
    return [...top, ...others].map(id => moods.find(m => m.id === id)).filter(Boolean);
  })();

  const suggested = suggestedMoods.flatMap(mood => {
    const pool = songs[mood.id]?.[language] || [];
    const played = userData.history.map(h => h.title);
    const unplayed = pool.filter(s => !played.includes(s.title));
    const picks = unplayed.length >= 2 ? unplayed.slice(0, 2) : pool.slice(0, 2);
    return picks.map(s => ({ ...s, mood: mood.id, moodData: mood }));
  });

  const playSong = (song) => {
    const url = platform === "spotify"
      ? `https://open.spotify.com/track/${song.spotifyId}`
      : `https://www.youtube.com/watch?v=${song.youtubeId}`;
    window.open(url, "_blank");
    onPlay({ ...song, platform, language, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
  };

  return (
    <div style={{ padding: "28px", maxWidth: 860, animation: "fadeUp .4s ease" }}>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>For You ✦</h2>
      <p style={{ color: "#444", fontSize: 13, marginBottom: 28 }}>
        {userData.history.length > 0 ? "Personalised picks based on your listening history." : "Curated picks to get you started."}
      </p>

      {/* Suggested mood pills */}
      <div style={{ marginBottom: 28 }}>
        <p style={{ fontSize: 11, color: "#333", letterSpacing: ".08em", fontWeight: 700, marginBottom: 12 }}>YOUR TOP MOODS</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {suggestedMoods.map(m => (
            <div key={m.id} className="tag" style={{ background: `${m.color}15`, border: `1px solid ${m.color}33`, color: m.color, fontSize: 13, padding: "7px 16px" }}>
              {m.emoji} {m.label}
            </div>
          ))}
        </div>
      </div>

      {/* Suggested songs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 12 }}>
        {suggested.map((song, i) => {
          const isFav = favorites.some(f => f.title === song.title && f.artist === song.artist);
          return (
            <div key={`${song.title}-${i}`} style={{ background: `${song.moodData.color}0d`, border: `1px solid ${song.moodData.color}22`, borderRadius: 16, padding: "16px 18px", animation: `fadeUp .4s ease ${i * .05}s both`, transition: "all .2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ display: "flex", alignItems: "center", gap: 3, marginBottom: 10 }}>
                <span style={{ fontSize: 14 }}>{song.moodData.emoji}</span>
                <span style={{ fontSize: 11, color: song.moodData.color, fontWeight: 600, marginLeft: 4 }}>{song.moodData.label.toUpperCase()}</span>
                <span style={{ fontSize: 11, color: "#333", marginLeft: "auto" }}>{song.duration}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 14, color: "#eee", marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{song.title}</div>
              <div style={{ fontSize: 12, color: "#555", marginBottom: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{song.artist}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" onClick={() => playSong(song)} style={{ flex: 1, padding: "9px", borderRadius: 10, fontSize: 12, background: song.moodData.color, color: "#000" }}>
                  {platform === "spotify" ? "♫ Play" : "▶ Play"}
                </button>
                <button className="btn" onClick={() => onFavorite(song)} style={{ width: 36, height: 36, borderRadius: 10, fontSize: 16, background: isFav ? "rgba(253,121,168,.2)" : "rgba(255,255,255,.06)", color: isFav ? "#FD79A8" : "#555", border: `1px solid ${isFav ? "rgba(253,121,168,.3)" : "transparent"}` }}>♥</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Favourites section */}
      {favorites.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <p style={{ fontSize: 11, color: "#333", letterSpacing: ".08em", fontWeight: 700, marginBottom: 16 }}>SAVED FAVOURITES ♥</p>
          <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 18, overflow: "hidden" }}>
            {favorites.map((song, i) => {
              const m = moods.find(x => x.id === song.mood) || moods[0];
              return (
                <div key={i} className="song-row" style={{ "--mc": "#FD79A8", display: "flex", alignItems: "center", gap: 14, padding: "13px 18px", borderBottom: i < favorites.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}
                  onClick={() => playSong({ ...song })}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${m.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{m.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{song.title}</div>
                    <div style={{ fontSize: 12, color: "#444" }}>{song.artist}</div>
                  </div>
                  <span style={{ color: "#FD79A8", fontSize: 14 }}>♥</span>
                  <button className="btn" onClick={e => { e.stopPropagation(); onFavorite(song); }} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 8, background: "rgba(255,107,107,.1)", color: "#ff6b6b", border: "none" }}>Remove</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── HISTORY ──────────────────────────────────────────────────────────────────
function History({ userData, onClear }) {
  const history = [...userData.history].reverse();
  const moodCounts = {};
  userData.history.forEach(h => { moodCounts[h.mood] = (moodCounts[h.mood] || 0) + 1; });
  const total = userData.history.length;

  return (
    <div style={{ padding: "28px", maxWidth: 860, animation: "fadeUp .4s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>Listening History ⏱</h2>
          <p style={{ color: "#444", fontSize: 13 }}>{total} song{total !== 1 ? "s" : ""} played in total.</p>
        </div>
        {total > 0 && (
          <button className="btn" onClick={onClear} style={{ padding: "9px 16px", borderRadius: 12, fontSize: 12, background: "rgba(255,107,107,.1)", color: "#ff6b6b", border: "1px solid rgba(255,107,107,.15)" }}>Clear All</button>
        )}
      </div>

      {/* Mood chart */}
      {total > 0 && (
        <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 18, padding: 22, marginBottom: 24 }}>
          <p style={{ fontSize: 11, color: "#444", letterSpacing: ".08em", fontWeight: 700, marginBottom: 16 }}>MOOD BREAKDOWN</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {Object.entries(moodCounts).map(([moodId, count]) => {
              const m = moods.find(x => x.id === moodId);
              const pct = Math.round((count / total) * 100);
              return (
                <div key={moodId} style={{ flex: "1 1 120px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "#888" }}>{m?.emoji} {m?.label}</span>
                    <span style={{ fontSize: 12, color: m?.color, fontWeight: 700 }}>{pct}%</span>
                  </div>
                  <div style={{ height: 5, background: "rgba(255,255,255,.06)", borderRadius: 3 }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: m?.color, borderRadius: 3, transition: "width .8s ease" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* History list */}
      {history.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#2a2a3a" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎵</div>
          <p style={{ fontSize: 14 }}>No history yet. Start playing songs!</p>
        </div>
      ) : (
        <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 18, overflow: "hidden" }}>
          {history.map((item, i) => {
            const m = moods.find(x => x.id === item.mood);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 18px", borderBottom: i < history.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none", animation: `slideIn .3s ease ${i * .03}s both` }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${m?.color || "#888"}22`, border: `1px solid ${m?.color || "#888"}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>{m?.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: "#444", marginTop: 2 }}>{item.artist}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
                  <span className="tag" style={{ background: `${m?.color || "#888"}15`, color: m?.color || "#888", border: "none", padding: "3px 8px", fontSize: 11 }}>{m?.label}</span>
                  <span style={{ fontSize: 11, color: "#333" }}>{item.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [session, setSession] = useState(() => getSession());
  const [page, setPage] = useState("dashboard");
  const [platform, setPlatform] = useState("youtube");
  const [language, setLanguage] = useState("hindi");
  const [moodColor, setMoodColor] = useState(null);
  const [userData, setUserData] = useState(() => session ? getUserData(session.email) : { history: [], favorites: [] });

  useEffect(() => {
    if (session) {
      const d = getUserData(session.email);
      setUserData(d);
    }
  }, [session]);

  const persistUserData = (data) => {
    setUserData(data);
    if (session) saveUserData(session.email, data);
  };

  const handleLogin = (s) => {
    setSession(s);
    setUserData(getUserData(s.email));
  };

  const handleLogout = () => {
    clearSession();
    setSession(null);
    setMoodColor(null);
    setPage("dashboard");
  };

  const handlePlay = (song) => {
    const updated = { ...userData, history: [...userData.history, song] };
    persistUserData(updated);
  };

  const handleFavorite = (song) => {
    const exists = userData.favorites.some(f => f.title === song.title && f.artist === song.artist);
    const favorites = exists
      ? userData.favorites.filter(f => !(f.title === song.title && f.artist === song.artist))
      : [...userData.favorites, song];
    persistUserData({ ...userData, favorites });
  };

  const handleClearHistory = () => {
    persistUserData({ ...userData, history: [] });
  };

  if (!session) return <><style>{G}</style><AuthPage onLogin={handleLogin} /></>;

  const pageColor = moodColor || "#a78bfa";

  return (
    <>
      <style>{G}</style>
      <div style={{ minHeight: "100vh", background: "#09090f", fontFamily: "'Outfit',sans-serif", color: "#fff", display: "flex", position: "relative", overflow: "hidden" }}>
        {/* Ambient glow */}
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", background: `radial-gradient(ellipse 55% 35% at 50% -5%,${pageColor}15,transparent 55%)`, transition: "background 1s ease", zIndex: 0 }} />
        {PARTICLES.map(p => (
          <div key={p.id} style={{ position: "fixed", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, borderRadius: "50%", background: pageColor, opacity: .06, animation: `float ${p.dur}s ${p.delay}s ease-in-out infinite`, pointerEvents: "none", zIndex: 0, transition: "background 1s" }} />
        ))}

        <div style={{ position: "relative", zIndex: 1, display: "flex", width: "100%", minHeight: "100vh" }}>
          <Sidebar user={session} activePage={page} setPage={setPage} onLogout={handleLogout} moodColor={pageColor} />
          <main style={{ flex: 1, overflowY: "auto", minHeight: "100vh" }}>
            {page === "dashboard" && <Dashboard user={session} userData={userData} moodColor={pageColor} setPage={setPage} />}
            {page === "discover" && <Discover platform={platform} setPlatform={setPlatform} language={language} setLanguage={setLanguage} moodColor={pageColor} setMoodColor={setMoodColor} onPlay={handlePlay} userData={userData} />}
            {page === "suggestions" && <Suggestions userData={userData} platform={platform} language={language} onPlay={handlePlay} onFavorite={handleFavorite} />}
            {page === "history" && <History userData={userData} onClear={handleClearHistory} />}
          </main>
        </div>
      </div>
    </>
  );
}