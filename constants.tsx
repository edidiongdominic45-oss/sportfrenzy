
import { Article } from './types';

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'The Great Revival: How the Lakers Turned Their Season Around',
    excerpt: 'After a sluggish start, LeBron and Davis have found a new rhythm that has the Western Conference on notice.',
    content: 'The Los Angeles Lakers have undergone a remarkable transformation in the last three weeks. Statistics show a 15% increase in defensive efficiency, largely credited to the return of key bench players and a strategic shift in their half-court offense. LeBron James remains the focal point, but it is Anthony Davis dominance in the paint that is truly scaring opponents.',
    category: 'NBA',
    author: 'Michael Jordan Jr.',
    publishedAt: '2024-05-15T10:00:00Z',
    imageUrl: 'https://picsum.photos/seed/lakers/800/600',
    readTime: '6 min',
    isTrending: true
  },
  {
    id: 'art-2',
    title: 'Super Bowl Predictions: Why the Chiefs are Still the Team to Beat',
    excerpt: 'Despite a few regular season stumbles, Patrick Mahomes continues to prove why he is the best in the league.',
    content: 'When the pressure is highest, Patrick Mahomes delivers. Analysis of recent game tape suggests that the Chiefs offense is evolving to handle more blitz-heavy schemes, making them virtually unstoppable in the red zone.',
    category: 'NFL',
    author: 'Jane Doe',
    publishedAt: '2024-05-15T09:30:00Z',
    imageUrl: 'https://picsum.photos/seed/chiefs/800/600',
    readTime: '4 min',
    isTrending: true
  },
  {
    id: 'art-3',
    title: 'Champions League Drama: Underdogs Rise as Giants Stumble',
    excerpt: 'A look at the surprising results from the first leg of the quarter-finals and what it means for the road to Wembley.',
    content: 'European football is witnessing a shift in power. Smaller clubs with innovative tactical systems are challenging the historical dominance of the traditional giants. The latest matches proved that teamwork and pressing can overcome raw star power.',
    category: 'SOCCER',
    author: 'Arlo White',
    publishedAt: '2024-05-14T15:00:00Z',
    imageUrl: 'https://picsum.photos/seed/soccer/800/600',
    readTime: '8 min'
  },
  {
    id: 'art-4',
    title: 'UFC 300: Breaking Down the Main Card',
    excerpt: 'Detailed analysis of the upcoming fights and who we think will walk away with the gold.',
    content: 'UFC 300 is set to be a historic event. From grappling specialists to knockout artists, every fight on the main card is a potential "Fight of the Night". We dive deep into the stylistic matchups.',
    category: 'UFC',
    author: 'Joe Rogan Enthusiast',
    publishedAt: '2024-05-14T12:00:00Z',
    imageUrl: 'https://picsum.photos/seed/ufc/800/600',
    readTime: '10 min'
  }
];
