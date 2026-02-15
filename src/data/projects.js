export const projects = [
	{
		id: 1,
		title: 'Nexus',
		image:
			'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
		shortDescription: 'A team collaboration dashboard with role-based workspaces.',
		fullDescription:
			'Nexus centralizes team planning, task management, and document collaboration in a single interface tailored for fast-moving product teams.',
		problemStatement:
			'Distributed teams were juggling too many disconnected tools, causing duplicated work and unclear ownership.',
		techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
		challenges:
			'Keeping live updates responsive for large workspaces while maintaining strict permission boundaries for different roles.',
		solution:
			'Built modular workspace permissions with optimized query patterns and websocket-driven incremental UI updates.',
		liveLink: 'https://example.com/nexus',
		repoLink: 'https://github.com/example/nexus',
	},
	{
		id: 2,
		title: 'PulseBoard',
		image:
			'https://images.unsplash.com/photo-1551281044-8b1da580d5c5?auto=format&fit=crop&w=1400&q=80',
		shortDescription: 'A real-time analytics panel for campaign performance tracking.',
		fullDescription:
			'PulseBoard helps growth teams monitor conversion funnels, traffic quality, and campaign ROI through live metrics and drill-down reports.',
		problemStatement:
			'Marketing teams lacked a single view to compare campaign performance across channels in real time.',
		techStack: ['React', 'TypeScript', 'Recharts', 'Firebase', 'Tailwind CSS'],
		challenges:
			'Normalizing incoming event formats from multiple providers and rendering charts smoothly on low-powered devices.',
		solution:
			'Implemented a lightweight event normalization layer and memoized chart pipelines with batched updates.',
		liveLink: 'https://example.com/pulseboard',
		repoLink: 'https://github.com/example/pulseboard',
	},
	{
		id: 3,
		title: 'Atlas Storefront',
		image:
			'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80',
		shortDescription: 'A modern e-commerce experience with fast product discovery.',
		fullDescription:
			'Atlas Storefront provides a performant shopping experience with faceted search, personalized recommendations, and streamlined checkout.',
		problemStatement:
			'Conversion rates dropped because product search and filtering were too slow on mobile.',
		techStack: ['React', 'Vite', 'Redux Toolkit', 'Stripe', 'Tailwind CSS'],
		challenges:
			'Balancing rich filtering options with low-latency responses and minimal layout shifts during navigation.',
		solution:
			'Introduced cache-aware query strategies, optimistic UI for cart flows, and stricter image/loading performance budgets.',
		liveLink: 'https://example.com/atlas-storefront',
		repoLink: 'https://github.com/example/atlas-storefront',
	},
]
