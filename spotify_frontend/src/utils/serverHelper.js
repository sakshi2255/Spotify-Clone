import { backendUrl } from "./config";

export const makeUnauthPostReq = async (Route, body) => {
   const response = await fetch(backendUrl + Route, {
  credentials: "include",
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body: JSON.stringify(body),
    });
    const formattedResponse = await response.json();
    return formattedResponse;
};

export const makeAuthenticatedPOSTRequest = async (route, body) => {
    const token = getToken();
   const response = await fetch(backendUrl + route, {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  credentials: "include", // 👈 here too!
});


    const contentType = response.headers.get("content-type");

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText); // ✅ shows 'Unauthorized' or any server message
    }

    if (contentType && contentType.includes("application/json")) {
        return await response.json();
    } else {
        return await response.text();
    }
};

export const makeAuthenticatedGETRequest = async (route) => {
    const token = getToken();
   const response = await fetch(backendUrl + route, {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  credentials: "include", // 👈 here too!
});


    const formattedResponse = await response.json();
    return formattedResponse;
};


const getToken = () => {
    const accessToken = document.cookie.replace(
        /(?:(?:^|.*;\s*)token\s*=\s*([^;]*).*$)|^.*$/,
        "$1"
    );
    return accessToken;
};

export const searchSpotifySongs = async (query = "arijit") => {
  try {
    const response = await fetch(`http://localhost:8080/spotify/search?q=${query}&type=track`);
    const data = await response.json();
    return data?.tracks?.items || [];
  } catch (error) {
    console.error("Error fetching Spotify songs:", error);
    return [];
  }
};

// Fetch previewable playlist by ID
export const getPlaylistById = async (id) => {
  const res = await fetch(`http://localhost:8080/spotify/playlist/${id}`);
  const data = await res.json();
  return data;
};

// Fetch random trending Spotify tracks
// export const getRandomSpotifyTracks = async () => {
//   const res = await fetch("http://localhost:8080/spotify/random-tracks");
//   const data = await res.json();
//   return data;
// };

export const getRandomSpotifyTracks = async () => {
  const res = await fetch("http://localhost:8080/spotify/random-tracks");
  if (!res.ok) {
    const errorText = await res.text(); // get plain error
    throw new Error("Failed to fetch tracks: " + errorText);
  }
  return await res.json();
};

export const likeSong = async (songId) => {
  return await makeAuthenticatedPOSTRequest(`/song/like/${songId}`, {});
};

export const unlikeSong = async (songId) => {
  return await makeAuthenticatedPOSTRequest(`/song/unlike/${songId}`, {});
};

