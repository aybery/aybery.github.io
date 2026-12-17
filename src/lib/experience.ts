// Everything written in the Experience section lives here.

export interface Row {
	what: string;
	/** Where it happened, or where a skill was used. */
	where: string;
	/** Skills have no date, so this is optional. */
	when?: string;
}

export interface Group {
	heading: string;
	rows: Row[];
}

// The page shows these in the same order.
export const experience: Group[] = [
	{
		heading: 'Education',
		rows: [
			{
				what: 'BSc (Hons) Computer Science and Music Production, 2:1',
				where: 'Keele University',
				when: '2022 – 2026'
			},
			{
				what: 'Year abroad',
				where:
					'Colorado State University. Software engineering in a Scrum team, microcontrollers, digital circuits and mixed reality.',
				when: '2024 – 2025'
			}
		]
	},
	{
		heading: 'Hackathons',
		rows: [
			{
				what: '2nd Place @ Music Hackspace - Music Technology Hackathon: London',
				where: 'Centre for Digital Music at Queen Mary University of London Challenge',
				when: '5–6 December 2026'
			},
			{
				what: '2nd Place @ Keele HACK x STEM Hackathon',
				where: 'Sustainability hackathon at Keele University',
				when: '28-29 March 2026'
			},
			{
				what: ' bet365 Technical Challenge Hackathon',
				where:
					'API challenge based on a game of guess who to learn about scalability and automation',
				when: '4 March 2026'
			}
		]
	},
	{
		heading: 'Certifications',
		rows: [
			{
				what: 'Google European University Challenge',
				where: 'Google Cloud Platform',
				when: 'June 2026'
			}
		]
	}
];

// Shown as one line under the Experience section.
export const skills = [
	'Java',
	'Python',
	'TypeScript',
	'JavaScript',
	'SQL',
	'SvelteKit',
	'Next.js',
	'Nuxt',
	'Flask',
	'Docker',
	'GitHub Actions',
	'Google Cloud Run',
	'Git',
	'Agile and Scrum',
	'C++ (learning)'
];
