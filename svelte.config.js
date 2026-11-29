import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Fully prerendered; `npm run build` writes the deployable site to build/.
		adapter: adapter()
	}
};

export default config;
