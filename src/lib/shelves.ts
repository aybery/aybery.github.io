// Everything written on the CDs lives here. Edit this file to change the words.

// One name for each file in src/lib/sleeves. Add a file, then add its name here.
export type Sleeve =
	| 'river'
	| 'frames'
	| 'neuron'
	| 'rack'
	| 'groove'
	| 'spines'
	| 'knobs'
	| 'pace'
	| 'mast'
	| 'strings'
	| 'wave';

export interface Track {
	name: string;
	/** Leave this out for tracks that are not tasks, such as races already run. */
	done?: boolean;
}

// The ? means "optional". TypeScript complains if a CD is missing anything else.
export interface CdInfo {
	title: string;
	status: string;
	description: string;
	/** Which picture goes on the front: the name of a file in src/lib/sleeves. */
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
		status: 'Live, in development',
		description: 'My portfolio, designed and built while I learn Svelte.',
		sleeve: 'groove',
		byline: 'Louis Abery',
		colour: '#4f6b52',
		ink: '#f0ead9',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Pages and navigation',
				done: true
			},
			{
				name: 'Automatic deployment',
				done: true
			},
			{
				name: 'CD shelf',
				done: true
			},
			{
				name: 'Experience section',
				done: true
			}
		],
		builtWith: 'SvelteKit, TypeScript, Tailwind',
		link: {
			text: 'See the code',
			href: 'https://github.com/aybery/aybery.github.io'
		}
	},
	{
		title: 'Framework test',
		status: 'Finished · Final year dissertation',
		description:
			'A side by side comparison of three JavaScript frameworks: Next.js, SvelteKit and Nuxt.',
		sleeve: 'frames',
		byline: 'Keele University',
		colour: '#ddd3bd',
		ink: '#2a2620',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Compared the three frameworks'
			},
			{
				name: 'Packaged each app with Docker'
			},
			{
				name: 'Automated the deployments'
			},
			{
				name: 'Released them to Google Cloud at the same time'
			}
		],
		builtWith: 'Next.js, SvelteKit, Nuxt, Docker, GitHub Actions, Google Cloud Run'
	},
	{
		title: 'Perceptron',
		status: 'Finished · Colorado State',
		description:
			'A small neural network that learns to sort images into categories, written from scratch.',
		sleeve: 'neuron',
		byline: 'Colorado State',
		colour: '#3d5a63',
		ink: '#e9e6dc',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Built the network from scratch'
			},
			{
				name: 'Loaded and processed image sets'
			},
			{
				name: 'Improved its accuracy over the project'
			}
		],
		builtWith: 'Java'
	},
	{
		title: 'Homelab',
		status: 'Running at home',
		description: 'My own small cluster of HP EliteDesk mini PCs.',
		sleeve: 'rack',
		byline: 'Louis Abery',
		colour: '#1f201d',
		ink: '#d9d3c4',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Chose and set up the hardware'
			},
			{
				name: 'Configured the local network'
			}
		],
		builtWith: 'HP EliteDesk mini PCs'
	},
	{
		title: 'CD collection',
		status: 'Up next',
		description: 'An app to search, sort and explore my 500+ CDs.',
		sleeve: 'spines',
		byline: 'Louis Abery',
		colour: '#b58a45',
		ink: '#211a10',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Import from Discogs',
				done: false
			},
			{
				name: 'Search and sort',
				done: false
			},
			{
				name: 'Barcode scanning',
				done: false
			}
		],
		builtWith: 'To be decided'
	},
	{
		title: 'Audio plugins',
		status: 'Learning',
		description:
			'Learning C++ and audio programming so I can make my own plugins for music software.',
		sleeve: 'knobs',
		byline: 'Louis Abery',
		colour: '#4a3a4c',
		ink: '#efe4d8',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Finish the first one',
				done: false
			}
		],
		builtWith: 'C++, JUCE'
	}
];

export const offTheClock: CdInfo[] = [
	{
		title: 'Triathlon',
		status: 'Swim, bike, run',
		description:
			'I raced triathlons across the USA during my year abroad, and I run long distances too.',
		sleeve: 'pace',
		byline: 'Swim, bike, run',
		colour: '#3d5a63',
		ink: '#e9e6dc',
		tracksHeading: 'Finish lines',
		tracks: [
			{
				name: 'Pumpkinman Nevada Triathlon'
			},
			{
				name: 'Lake Havasu Arizona Triathlon'
			},
			{
				name: 'USATriathlon Collegiate Nationals Florida Triathlon'
			},
			{
				name: 'Colorado Marathon'
			},
			{
				name: '3x Endure24 Reading'
			},
			{
				name: '2x Reading Half Marathon'
			}
		]
	},
	{
		title: 'Electronics',
		status: 'Tinkering and repairs',
		description:
			'Electronics projects and repairs. I built a small synthesiser, and repaired a few devices.',
		sleeve: 'groove',
		byline: 'Tinkering and repairs',
		colour: '#8d4e7a',
		ink: '#efe4d8',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Built a small synthesiser'
			},
			{
				name: 'Repaired a few devices'
			}
		],
		builtWith: 'Raspberry Pi Pico, Arduino, microcontrollers, digital circuits'
	},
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
			{
				name: 'Finish one',
				done: false
			},
			{
				name: 'Put it here',
				done: false
			}
		]
	},
	{
		title: 'Guitar',
		status: 'Always practising',
		description: 'I play guitar. Recordings will go on this disc.',
		sleeve: 'strings',
		byline: 'Unreleased',
		colour: '#4a3a4c',
		ink: '#efe4d8',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Record something',
				done: false
			}
		]
	},
	{
		title: 'College radio',
		status: 'KCSU Fort Collins',
		description:
			'I trained and volunteered at the student radio station in Colorado, and read ads on air for its DJ-a-thon fundraiser.',
		sleeve: 'mast',
		byline: 'KCSU Fort Collins',
		colour: '#8d3f2d',
		ink: '#f3e3cf',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Trained at the station'
			},
			{
				name: 'Read ads on air'
			},
			{
				name: 'Helped raise donations'
			}
		]
	},
	{
		title: 'Volunteering',
		status: 'Helping out',
		description:
			'Volunteering at Keele University and in the local community, including helping with the university’s open days.',
		sleeve: 'spines',
		byline: 'Helping out',
		colour: '#4f6b52',
		ink: '#f0ead9',
		tracksHeading: 'Tracklist',
		tracks: [
			{
				name: 'Helped with the university’s open days'
			},
			{
				name: 'Volunteered at the university and in the local community'
			}
		]
	}
];
