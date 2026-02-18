export interface Profile {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
}

export const profiles: Profile[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Senior Product Designer',
    description: 'Passionate about creating intuitive user experiences that make a difference. 5+ years designing digital products for startups and enterprises.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    role: 'Full Stack Developer',
    description: 'Building scalable web applications with modern technologies. Open source enthusiast and tech blogger sharing knowledge with the community.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Data Scientist',
    description: 'Turning complex data into actionable insights. Specialized in machine learning and predictive analytics for healthcare and finance sectors.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'DevOps Engineer',
    description: 'Automating infrastructure and streamlining deployment pipelines. Kubernetes certified and cloud architecture expert with AWS and Azure.',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '5',
    name: 'Aisha Patel',
    role: 'Marketing Strategist',
    description: 'Crafting data-driven marketing campaigns that drive growth. Expertise in digital marketing, brand strategy, and content creation.',
    avatar: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '6',
    name: 'James Wright',
    role: 'Mobile Developer',
    description: 'Creating beautiful native mobile experiences for iOS and Android. Focused on performance optimization and delightful user interactions.',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];
