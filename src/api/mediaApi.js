import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY;

function requireKey(name, value) {
    if (!value) {
        throw new Error(`Missing ${name}. Add it to the local .env file and to Vercel Project Settings > Environment Variables.`);
    }
}

export async function fetchPhotos(query, page = 1, per_page = 20) {
    requireKey('VITE_UNSPLASH_KEY', UNSPLASH_KEY);
    try {
        const res = await axios.get('https://api.unsplash.com/search/photos', {
            params: { query, page, per_page },
            headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` }
        })
        return res.data
    } catch (error) {
        if (error.response?.status === 401) {
            throw new Error('Unsplash rejected VITE_UNSPLASH_KEY (401 Unauthorized). Check or replace the API key.', { cause: error });
        }
        throw error;
    }
}

export async function fetchGIFs(query, page = 1, per_page = 20) {
    requireKey('VITE_GIPHY_KEY', GIPHY_KEY);
    try {
        const res = await axios.get('https://api.giphy.com/v1/gifs/search', {
            params: {
                api_key: GIPHY_KEY,
                q: query,
                limit: per_page,
                offset: (page - 1) * per_page
            }
        })
        return res.data
    } catch (error) {
        if (error.response?.status === 401) {
            throw new Error('GIPHY rejected VITE_GIPHY_KEY (401 Unauthorized). Create or replace the GIPHY API key.', { cause: error });
        }
        throw error;
    }
}

export async function fetchVideos(query, page = 1, per_page = 15) {
    requireKey('VITE_PIXABAY_KEY', PIXABAY_KEY);
    try {
        const res = await axios.get('https://pixabay.com/api/videos/', {
            params: {
                key: PIXABAY_KEY,
                q: query,
                page,
                per_page
            }
        })
        return res.data
    } catch (error) {
        if (error.response?.status === 400) {
            throw new Error('Pixabay rejected the video request. Verify VITE_PIXABAY_KEY and use a per_page value between 3 and 200.', { cause: error });
        }
        throw error;
    }
}