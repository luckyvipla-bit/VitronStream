/**
 * VitronStream Extension Template
 * 
 * This script is evaluated by the app's JavaScript engine.
 * It must implement the 4 core functions below and return JSON data.
 * 
 * You can use fetch() for network requests.
 * For HTML parsing, use Regex or simple string manipulation.
 */

const BASE_URL = "https://api.jikan.moe/v4"; // Example using Jikan (MyAnimeList) API

/**
 * Returns categories for the Home screen.
 * Expected: [{category: "Trending", results: [{id, title, poster_image}]}]
 */
async function getHomePage() {
    try {
        const response = await fetch(`${BASE_URL}/top/anime?limit=10`);
        const data = await response.json();
        
        return [{
            category: "Top Anime",
            results: data.data.map(item => ({
                id: item.mal_id.toString(),
                title: item.title,
                poster_image: item.images.jpg.large_image_url
            }))
        }];
    } catch (error) {
        console.error("getHomePage error:", error);
        return [];
    }
}

/**
 * Searches for anime based on a query.
 * Expected: [{id, title, poster_image}]
 */
async function search(query) {
    try {
        const response = await fetch(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=20`);
        const data = await response.json();
        
        return data.data.map(item => ({
            id: item.mal_id.toString(),
            title: item.title,
            poster_image: item.images.jpg.large_image_url
        }));
    } catch (error) {
        console.error("search error:", error);
        return [];
    }
}

/**
 * Returns a list of episodes for a specific anime.
 * Expected: [{episodeId, episodeNumber, title}]
 */
async function getEpisodes(animeId) {
    try {
        // Mocking episodes as Jikan's episode endpoint varies
        // In a real scraper, you would fetch the episode list page and parse it.
        const episodes = [];
        for (let i = 1; i <= 12; i++) {
            episodes.push({
                episodeId: `${animeId}-ep-${i}`,
                episodeNumber: i,
                title: `Episode ${i}`
            });
        }
        return episodes;
    } catch (error) {
        console.error("getEpisodes error:", error);
        return [];
    }
}

/**
 * Returns the streaming URL and subtitles for an episode.
 * Expected: {video_url: "https://...m3u8", subtitles: []}
 */
async function getStream(episodeId) {
    try {
        /**
         * SCRAPER LOGIC EXAMPLE:
         * 1. Fetch the streaming page: const html = await (await fetch(url)).text();
         * 2. Use Regex to find the .m3u8 link:
         *    const m3u8Regex = /file:\s*"(https:\/\/.*?\.m3u8)"/;
         *    const match = html.match(m3u8Regex);
         *    const videoUrl = match ? match[1] : "";
         */
        
        // Mocking a public HLS stream for testing
        return {
            video_url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
            subtitles: []
        };
    } catch (error) {
        console.error("getStream error:", error);
        return { video_url: "", subtitles: [] };
    }
}

// Export functions for the engine (if needed by the environment)
// In this app, we call them directly from the global scope.
