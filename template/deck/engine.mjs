// Embeds local images, such as the guide's diagrams, into the deck, since the build does not copy them.
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';

const types = {
	'.avif': 'image/avif',
	'.gif': 'image/gif',
	'.jpeg': 'image/jpeg',
	'.jpg': 'image/jpeg',
	'.png': 'image/png',
	'.svg': 'image/svg+xml',
	'.webp': 'image/webp',
};

function embedImages(md) {
	md.inline.ruler2.before('marpit_parse_image', 'embed_images', ({ tokens }) => {
		for (const token of tokens) {
			if (token.type !== 'image') continue;
			const src = token.attrGet('src');
			// Leave URLs and paths from the root of the site as they are.
			if (/^([a-z][a-z0-9+.-]*:|\/)/i.test(src)) continue;
			const file = new URL(src, import.meta.url);
			const type = types[extname(file.pathname).toLowerCase()];
			if (!type) throw new Error(`A slide cannot show this type of image: ${src}`);
			token.attrSet('src', `data:${type};base64,${readFileSync(file).toString('base64')}`);
		}
	});
}

export default ({ marp }) => marp.use(embedImages);
