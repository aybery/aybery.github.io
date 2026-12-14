// Everything written on the CDs lives here. Edit this file to change the words.

export type Sleeve = 'groove' | 'spines' | 'pace' | 'java' | 'wave' | 'strings' | 'album';

export interface Track {
	name: string;
	/** Leave this out for tracks that are not tasks, such as songs to listen for. */
	done?: boolean;
}

// The ? means "optional". TypeScript complains if a CD is missing anything else.
export interface CdInfo {
	title: string;
	status: string;
	description: string;
	/** Which drawing in Sleeve.svelte goes on the front. */
	sleeve: Sleeve;
	/** The small line under the title on the sleeve. */
	byline: string;
	/** Colour of the plastic and sleeve, then of the print on it. */
	colour: string;
	ink: string;
	tracksHeading: string;
	tracks: Track[];
	note?: { heading: string; text: string };
	builtWith?: string;
	link?: { text: string; href: string };
}

export const projects: CdInfo[] = [
	{
		title: 'This website',
		status: 'In progress',
		description: 'My portfolio, designed and built while I learn Svelte.',
		sleeve: 'groove',
		byline: 'Louis Abery',
		colour: '#7c2f2b',
		ink: '#f3e6d3',
		tracksHeading: 'Tracklist',
		tracks: [
			{ name: 'Pages and navigation', done: true },
			{ name: 'Automatic deployment', done: true },
			{ name: 'CD shelf', done: false }
		],
		note: {
			heading: 'Placeholder heading',
			text: 'Still making this website so give me some time to figure out everything!'
		},
		builtWith: 'SvelteKit, TypeScript, Tailwind',
		link: { text: 'Read the code', href: 'https://github.com/aybery/aybery.github.io' }
	},
	{
		title: 'CD collection',
		status: 'Up next',
		description: 'An app to search, sort and explore my CDs. It will fill the music shelf below.',
		sleeve: 'spines',
		byline: 'Louis Abery',
		colour: '#ddd3bd',
		ink: '#2a2620',
		tracksHeading: 'Tracklist',
		tracks: [
			{ name: 'Import from Discogs', done: false },
			{ name: 'Search and sort', done: false },
			{ name: 'Barcode scanning', done: false },
			{ name: 'What the collection says about me', done: false }
		],
		note: {
			heading: 'The problem to solve',
			text: 'How to turn a shelf of plastic into clean data without typing it all in.'
		},
		builtWith: 'To be decided'
	},
	{
		title: 'Training log',
		status: 'Planned',
		description: 'Swim, bike, run, gym and food in one place.',
		sleeve: 'pace',
		byline: 'Louis Abery',
		colour: '#3d5a63',
		ink: '#e9e6dc',
		tracksHeading: 'Tracklist',
		tracks: [
			{ name: 'Log a session', done: false },
			{ name: 'Weekly totals', done: false },
			{ name: 'Progress over time', done: false }
		],
		builtWith: 'To be decided'
	},
	{
		// TODO Louis: fill this in with a real project, or delete it before shipping.
		title: 'Java project',
		status: 'Placeholder',
		description: 'Details to come.',
		sleeve: 'java',
		byline: 'Louis Abery',
		colour: '#1f201d',
		ink: '#d9d3c4',
		tracksHeading: 'Tracklist',
		tracks: [
			{ name: 'What it does', done: false },
			{ name: 'The hardest part', done: false },
			{ name: 'The result', done: false }
		],
		builtWith: 'Java'
	}
];

// TODO Louis: swap these for five real favourites, or delete them before shipping.
const albumColours = [
	{ colour: '#e3ddcf', ink: '#26241f' },
	{ colour: '#22302c', ink: '#dfe2d6' },
	{ colour: '#8d8f86', ink: '#1c1d1a' },
	{ colour: '#5f2f33', ink: '#f0e0d4' },
	{ colour: '#191a1c', ink: '#d8d4ca' }
];

const favouriteAlbums: CdInfo[] = albumColours.map((colours, i) => ({
	...colours,
	title: `Album ${i + 1}`,
	status: 'Placeholder for a favourite album',
	description: 'Why this one matters to me, to come.',
	sleeve: 'album',
	byline: 'Artist',
	tracksHeading: 'Listen for',
	tracks: [{ name: 'First track to play' }, { name: 'Best bit of production' }]
}));

export const music: CdInfo[] = [
	{
		title: 'Remixes',
		status: 'Nothing finished yet',
		description:
			'Remixes and mashups. When the first one is done, you will be able to play it here.',
		sleeve: 'wave',
		byline: 'Unreleased',
		colour: '#b58a45',
		ink: '#211a10',
		tracksHeading: 'Tracklist',
		tracks: [
			{ name: 'Finish one', done: false },
			{ name: 'Put it here', done: false }
		]
	},
	{
		title: 'Guitar',
		status: 'Nothing recorded yet',
		description: 'I play guitar. Recordings will go on this disc.',
		sleeve: 'strings',
		byline: 'Unreleased',
		colour: '#4a3a4c',
		ink: '#efe4d8',
		tracksHeading: 'Tracklist',
		tracks: [{ name: 'Record something', done: false }]
	},
	...favouriteAlbums
];
