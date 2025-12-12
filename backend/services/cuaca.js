const axios = require("axios");

async function getCuacaBMKG(lat, lon) {
  try {
    const res = await axios.get("https://api.bmkg.go.id/publik/prakiraan-cuaca", {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; FarmerApp/1.0)",
        "Accept": "application/json"
      }
    });

    return res.data;

  } catch (err) {
    console.log("BMKG ERROR:", err.response?.status, err.response?.data?.message);
    return null;
  }
}

module.exports = { getCuacaBMKG };
