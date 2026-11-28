import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
    preprocess: vitePreprocess(),
    kit: {
        adapter: adapter({
            pages: 'build',
            assets: 'build',
            fallback: 'index.html',
            precompress: false,
            strict: true
        }),
        csp: {
            mode: 'hash',
            directives: {
                'default-src': ['self'],
                'script-src': ['self'],
                'style-src': ['self', 'unsafe-inline'],
                'img-src': ['self', 'data:'],
                'font-src': ['self'],
                'connect-src': ['self', 'https://api.web3forms.com'],
                'form-action': ['self', 'https://api.web3forms.com'],
                'frame-ancestors': ['none'],
                'base-uri': ['self']
            }
        }
    }
};

export default config;
