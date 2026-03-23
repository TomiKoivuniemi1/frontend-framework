export const http = {
  // GET request for the endpoint to fetch from
  get: async (url, onError) => {
    try {
      const response = await fetch(url);
      // Convert the response body to JSON and return it
      return await response.json();
    } catch (err) {
      if (onError) onError(err);
      else console.error("GET request failed:", err);
    }
  },

   // POST request with a JSON body
  post: async (url, data, onError) => {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (err) {
      if (onError) onError(err);
      else console.error("POST request failed:", err);
    }
  },

  // Fetch a list and return random
  getRandom: async (url, onError) => {
    const list = await http.get(url, onError);
    if (!Array.isArray(list)) return null;
    const index = Math.floor(Math.random() * list.length);
    return list[index];
  }
};
