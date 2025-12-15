import { Lesson } from '../types';

export const sampleLessons: Lesson[] = [
  {
    id: 'making-friends-1',
    title: 'Joining a Game',
    description: 'Learn how to join other kids who are playing',
    category: 'making_friends',
    isCompleted: false,
    isLocked: false,
    scenarios: [
      {
        id: 'mf1-s1',
        title: 'At the Playground',
        description: 'You see some kids playing with a ball at the playground. You want to join them. What do you do?',
        choices: [
          {
            id: 'mf1-s1-c1',
            text: 'Walk up and say "Hi! Can I play too?"',
            tier: 'best',
            feedback: 'Asking politely is a great way to make friends! Most kids are happy to include others who ask nicely.',
          },
          {
            id: 'mf1-s1-c2',
            text: 'Watch them quietly for a while',
            tier: 'okay',
            feedback: "It's okay to watch first, but try saying hi too! Standing nearby shows interest, but joining in is even better.",
          },
          {
            id: 'mf1-s1-c3',
            text: 'Grab the ball and start playing',
            tier: 'not_recommended',
            feedback: "Taking things without asking can upset others. It's better to ask first so everyone feels respected.",
          },
        ],
      },
      {
        id: 'mf1-s2',
        title: 'Building Blocks',
        description: 'Some classmates are building a tower with blocks. You want to help. What do you do?',
        choices: [
          {
            id: 'mf1-s2-c1',
            text: 'Say "That looks cool! Can I help build?"',
            tier: 'best',
            feedback: "Giving a compliment and asking to join is perfect! It shows you're interested in what they're doing.",
          },
          {
            id: 'mf1-s2-c2',
            text: 'Sit nearby and start building your own tower',
            tier: 'okay',
            feedback: 'Building nearby is a start! But asking to join their project might be more fun for everyone.',
          },
          {
            id: 'mf1-s2-c3',
            text: 'Add blocks to their tower without asking',
            tier: 'not_recommended',
            feedback: 'They might have a plan for their tower. Asking first shows you respect their ideas.',
          },
        ],
      },
      {
        id: 'mf1-s3',
        title: 'Tag Game',
        description: 'Kids are playing tag at recess. You want to join but the game already started. What do you do?',
        choices: [
          {
            id: 'mf1-s3-c1',
            text: 'Wait for a pause and ask "Can I join next round?"',
            tier: 'best',
            feedback: 'Waiting for the right moment and asking politely is the best approach. You\'ll likely be welcomed!',
          },
          {
            id: 'mf1-s3-c2',
            text: 'Ask a teacher to help you join',
            tier: 'okay',
            feedback: "It's okay to ask for help! But try asking the kids yourself first - it's good practice.",
          },
          {
            id: 'mf1-s3-c3',
            text: 'Just start running and playing anyway',
            tier: 'not_recommended',
            feedback: 'Jumping in without asking can confuse the game. The other kids might not know you\'re playing!',
          },
        ],
      },
    ],
  },
  {
    id: 'conversation-1',
    title: 'Starting a Chat',
    description: 'Learn how to start talking with someone new',
    category: 'conversation',
    isCompleted: false,
    isLocked: false,
    scenarios: [
      {
        id: 'cv1-s1',
        title: 'New Classmate',
        description: 'A new student joins your class. They look a little nervous sitting alone. What do you do?',
        choices: [
          {
            id: 'cv1-s1-c1',
            text: 'Smile and say "Hi! I\'m [your name]. Do you want to sit with us?"',
            tier: 'best',
            feedback: "Being welcoming to new people is wonderful! You'll make them feel so much better.",
          },
          {
            id: 'cv1-s1-c2',
            text: 'Give them a friendly wave from your seat',
            tier: 'okay',
            feedback: "A wave is friendly! But going over to talk would help them feel even more welcome.",
          },
          {
            id: 'cv1-s1-c3',
            text: 'Wait for them to talk to you first',
            tier: 'not_recommended',
            feedback: "New people often feel shy. Taking the first step to be friendly really helps them!",
          },
        ],
      },
      {
        id: 'cv1-s2',
        title: 'Cool Shirt',
        description: 'You notice someone wearing a shirt with your favorite cartoon character. What do you do?',
        choices: [
          {
            id: 'cv1-s2-c1',
            text: 'Say "I love that show too! Who\'s your favorite character?"',
            tier: 'best',
            feedback: "Finding something in common is a great way to start a conversation! Asking questions shows you care.",
          },
          {
            id: 'cv1-s2-c2',
            text: 'Say "Cool shirt!" and walk away',
            tier: 'okay',
            feedback: "A compliment is nice! But staying to chat might lead to a new friendship.",
          },
          {
            id: 'cv1-s2-c3',
            text: 'Point at their shirt and laugh',
            tier: 'not_recommended',
            feedback: "Laughing might seem like you're making fun of them, even if you like it! Use words instead.",
          },
        ],
      },
    ],
  },
  {
    id: 'conflict-1',
    title: 'Solving Disagreements',
    description: 'Learn how to handle it when you disagree with someone',
    category: 'conflict_resolution',
    isCompleted: false,
    isLocked: false,
    scenarios: [
      {
        id: 'cf1-s1',
        title: 'Who Goes First',
        description: 'You and your friend both want to go first on the slide. What do you do?',
        choices: [
          {
            id: 'cf1-s1-c1',
            text: 'Say "Let\'s take turns! You go first this time, I\'ll go first next time"',
            tier: 'best',
            feedback: "Taking turns is fair and keeps friendships strong! You're being a great problem solver.",
          },
          {
            id: 'cf1-s1-c2',
            text: 'Suggest playing rock-paper-scissors to decide',
            tier: 'okay',
            feedback: "Using a game to decide is fair! Both of you get an equal chance.",
          },
          {
            id: 'cf1-s1-c3',
            text: 'Push past them to go first',
            tier: 'not_recommended',
            feedback: "Pushing isn't safe and can hurt feelings. Talking it out works much better!",
          },
        ],
      },
      {
        id: 'cf1-s2',
        title: 'Different Ideas',
        description: 'You want to play superheroes but your friend wants to play animals. What do you do?',
        choices: [
          {
            id: 'cf1-s2-c1',
            text: 'Say "What if we play superhero animals? That could be fun!"',
            tier: 'best',
            feedback: "Combining ideas is creative and makes everyone happy! You're great at compromising.",
          },
          {
            id: 'cf1-s2-c2',
            text: 'Say "Okay, we can play animals today"',
            tier: 'okay',
            feedback: "Letting your friend choose sometimes is kind! Just make sure you get a turn to pick too.",
          },
          {
            id: 'cf1-s2-c3',
            text: 'Say "No, we have to play MY game"',
            tier: 'not_recommended',
            feedback: "Friends take turns choosing. Insisting on your way might make your friend feel unimportant.",
          },
        ],
      },
      {
        id: 'cf1-s3',
        title: 'Broken Toy',
        description: 'Your friend accidentally breaks your toy. They look really sorry. What do you do?',
        choices: [
          {
            id: 'cf1-s3-c1',
            text: 'Take a deep breath and say "It was an accident. I\'m sad, but I know you didn\'t mean to"',
            tier: 'best',
            feedback: "Staying calm when you're upset is really mature! Accidents happen to everyone.",
          },
          {
            id: 'cf1-s3-c2',
            text: 'Walk away to calm down before talking',
            tier: 'okay',
            feedback: "Taking time to cool off is smart! Just remember to come back and talk it out.",
          },
          {
            id: 'cf1-s3-c3',
            text: 'Yell "You ruined everything!"',
            tier: 'not_recommended',
            feedback: "It's okay to feel upset, but yelling can hurt your friendship. Try taking deep breaths first.",
          },
        ],
      },
    ],
  },
  {
    id: 'empathy-1',
    title: 'Understanding Feelings',
    description: 'Learn to notice and respond to how others feel',
    category: 'empathy',
    isCompleted: false,
    isLocked: false,
    scenarios: [
      {
        id: 'em1-s1',
        title: 'Sad Friend',
        description: 'Your friend is sitting alone and looks sad. What do you do?',
        choices: [
          {
            id: 'em1-s1-c1',
            text: 'Sit next to them and ask "Are you okay? Do you want to talk about it?"',
            tier: 'best',
            feedback: "Checking on friends when they're sad shows you really care. You're a wonderful friend!",
          },
          {
            id: 'em1-s1-c2',
            text: 'Bring them a toy to cheer them up',
            tier: 'okay',
            feedback: "Trying to cheer them up is thoughtful! Sometimes asking what's wrong helps more though.",
          },
          {
            id: 'em1-s1-c3',
            text: 'Leave them alone - they probably want privacy',
            tier: 'not_recommended',
            feedback: "Sad friends often want company, even if they seem quiet. A kind word can help a lot!",
          },
        ],
      },
      {
        id: 'em1-s2',
        title: 'Left Out',
        description: 'You notice a classmate wasn\'t invited to a birthday party everyone else is talking about. What do you do?',
        choices: [
          {
            id: 'em1-s2-c1',
            text: 'Talk to them about something else and invite them to play with you',
            tier: 'best',
            feedback: "Changing the subject and including them is so kind! You're helping them feel better.",
          },
          {
            id: 'em1-s2-c2',
            text: 'Stop talking about the party when they\'re nearby',
            tier: 'okay',
            feedback: "Being aware of their feelings is good! But reaching out to include them would be even better.",
          },
          {
            id: 'em1-s2-c3',
            text: 'Keep talking about how fun the party will be',
            tier: 'not_recommended',
            feedback: "This might make them feel even worse about not being invited. Think about how they might feel.",
          },
        ],
      },
    ],
  },
  {
    id: 'sharing-1',
    title: 'Sharing & Taking Turns',
    description: 'Learn how to share toys and take turns fairly',
    category: 'sharing',
    isCompleted: false,
    isLocked: false,
    scenarios: [
      {
        id: 'sh1-s1',
        title: 'Only One Swing',
        description: 'There\'s only one swing left and you and another kid both want it. What do you do?',
        choices: [
          {
            id: 'sh1-s1-c1',
            text: 'Say "Want to take turns? We can count to 50 then switch"',
            tier: 'best',
            feedback: "Setting a fair time limit helps everyone get a turn! Great problem-solving!",
          },
          {
            id: 'sh1-s1-c2',
            text: 'Let them have it and wait nearby',
            tier: 'okay',
            feedback: "That's generous! But it's also okay to ask for a turn after they're done.",
          },
          {
            id: 'sh1-s1-c3',
            text: 'Run faster to get there first',
            tier: 'not_recommended',
            feedback: "Racing might seem unfair to the other person. Talking about sharing works better!",
          },
        ],
      },
      {
        id: 'sh1-s2',
        title: 'Snack Time',
        description: 'You have some cookies and your friend forgot their snack. What do you do?',
        choices: [
          {
            id: 'sh1-s2-c1',
            text: 'Offer to share: "Do you want some of mine?"',
            tier: 'best',
            feedback: "Sharing when someone needs help is really kind! Your friend is lucky to have you.",
          },
          {
            id: 'sh1-s2-c2',
            text: 'Eat your cookies quickly so they don\'t see',
            tier: 'okay',
            feedback: "It's your snack, but sharing could make your friend's day better!",
          },
          {
            id: 'sh1-s2-c3',
            text: 'Say "Too bad you forgot yours!"',
            tier: 'not_recommended',
            feedback: "That might hurt their feelings. We all forget things sometimes!",
          },
        ],
      },
    ],
  },
];

// Helper function to get lessons by category
export function getLessonsByCategory(category: string): Lesson[] {
  return sampleLessons.filter((lesson) => lesson.category === category);
}

// Helper function to get a single lesson by ID
export function getLessonById(id: string): Lesson | undefined {
  return sampleLessons.find((lesson) => lesson.id === id);
}

// Get all categories with their lesson counts
export function getCategorySummary() {
  const categories = [
    { category: 'conversation', title: 'Starting Conversations', emoji: '💬' },
    { category: 'making_friends', title: 'Making Friends', emoji: '🤝' },
    { category: 'conflict_resolution', title: 'Handling Conflicts', emoji: '🕊️' },
    { category: 'empathy', title: 'Understanding Feelings', emoji: '❤️' },
    { category: 'sharing', title: 'Sharing & Taking Turns', emoji: '🎁' },
  ];

  return categories.map((cat) => ({
    ...cat,
    count: sampleLessons.filter((l) => l.category === cat.category).length,
    lessons: sampleLessons.filter((l) => l.category === cat.category),
  }));
}
