const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Category = require('./models/Category');
const Question = require('./models/Question');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/quizapp';

const categories = [
  { name: 'JavaScript', description: 'Test your JavaScript knowledge', icon: '⚡', color: '#f7df1e' },
  { name: 'React', description: 'React.js concepts and hooks', icon: '⚛️', color: '#61dafb' },
  { name: 'Node.js', description: 'Backend development with Node', icon: '🟩', color: '#68a063' },
  { name: 'General Knowledge', description: 'Trivia and general facts', icon: '🌍', color: '#10b981' },
  { name: 'Science', description: 'Physics, Chemistry, Biology', icon: '🔬', color: '#8b5cf6' },
  { name: 'History', description: 'World history and events', icon: '📜', color: '#f59e0b' },
];

const getQuestions = (categoryMap) => [
  // JavaScript
  { question: 'What does `typeof null` return in JavaScript?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], correctAnswer: 2, category: categoryMap['JavaScript'], difficulty: 'easy', explanation: 'typeof null returns "object" — a historical bug in JS' },
  { question: 'Which method removes the last element from an array?', options: ['shift()', 'pop()', 'splice()', 'slice()'], correctAnswer: 1, category: categoryMap['JavaScript'], difficulty: 'easy' },
  { question: 'What is a closure in JavaScript?', options: ['A function with no return value', 'A function that has access to variables from its outer scope', 'An immediately invoked function', 'A method on an object'], correctAnswer: 1, category: categoryMap['JavaScript'], difficulty: 'medium' },
  { question: 'What does the `===` operator check?', options: ['Value only', 'Type only', 'Both value and type', 'Reference equality'], correctAnswer: 2, category: categoryMap['JavaScript'], difficulty: 'easy' },
  { question: 'What is the output of `[] + []`?', options: ['0', '[]', '"[object Object]"', '""'], correctAnswer: 3, category: categoryMap['JavaScript'], difficulty: 'hard' },
  { question: 'Which keyword declares a block-scoped variable?', options: ['var', 'let', 'function', 'static'], correctAnswer: 1, category: categoryMap['JavaScript'], difficulty: 'easy' },
  { question: 'What does `Promise.all()` do?', options: ['Runs promises sequentially', 'Runs all promises in parallel and waits for all', 'Returns the first resolved promise', 'Catches all errors'], correctAnswer: 1, category: categoryMap['JavaScript'], difficulty: 'medium' },
  { question: 'What is event bubbling?', options: ['An event triggered multiple times', 'An event propagating up the DOM tree', 'An async event handler', 'A DOM mutation event'], correctAnswer: 1, category: categoryMap['JavaScript'], difficulty: 'medium' },

  // React
  { question: 'Which hook is used for side effects in React?', options: ['useState', 'useEffect', 'useRef', 'useMemo'], correctAnswer: 1, category: categoryMap['React'], difficulty: 'easy' },
  { question: 'What is the virtual DOM?', options: ['A server-side DOM', 'A lightweight in-memory representation of the real DOM', 'A browser extension', 'A React component'], correctAnswer: 1, category: categoryMap['React'], difficulty: 'easy' },
  { question: 'What does `useCallback` do?', options: ['Caches a value', 'Memoizes a function reference', 'Fetches data', 'Creates a ref'], correctAnswer: 1, category: categoryMap['React'], difficulty: 'medium' },
  { question: 'What is the purpose of keys in React lists?', options: ['Styling elements', 'Helping React identify changed items', 'Sorting elements', 'Adding event listeners'], correctAnswer: 1, category: categoryMap['React'], difficulty: 'easy' },
  { question: 'What is React Context used for?', options: ['Routing', 'Sharing state without prop drilling', 'Fetching APIs', 'Styling components'], correctAnswer: 1, category: categoryMap['React'], difficulty: 'medium' },
  { question: 'Which lifecycle method is equivalent to useEffect with empty deps?', options: ['componentDidUpdate', 'componentWillMount', 'componentDidMount', 'shouldComponentUpdate'], correctAnswer: 2, category: categoryMap['React'], difficulty: 'medium' },

  // Node.js
  { question: 'What is Node.js built on?', options: ['SpiderMonkey', 'V8 JavaScript Engine', 'JVM', 'Chakra'], correctAnswer: 1, category: categoryMap['Node.js'], difficulty: 'easy' },
  { question: 'Which module is used to create an HTTP server in Node.js?', options: ['fs', 'path', 'http', 'net'], correctAnswer: 2, category: categoryMap['Node.js'], difficulty: 'easy' },
  { question: 'What does npm stand for?', options: ['Node Package Module', 'Node Package Manager', 'New Project Manager', 'Node Project Module'], correctAnswer: 1, category: categoryMap['Node.js'], difficulty: 'easy' },
  { question: 'What is the event loop in Node.js?', options: ['A loop that runs code forever', 'A mechanism for handling async operations', 'A type of array', 'A database connection pool'], correctAnswer: 1, category: categoryMap['Node.js'], difficulty: 'medium' },
  { question: 'What does `process.env` access?', options: ['Process memory', 'Environment variables', 'CPU usage', 'File system'], correctAnswer: 1, category: categoryMap['Node.js'], difficulty: 'easy' },

  // General Knowledge
  { question: 'What is the capital of France?', options: ['London', 'Berlin', 'Paris', 'Madrid'], correctAnswer: 2, category: categoryMap['General Knowledge'], difficulty: 'easy' },
  { question: 'How many continents are there on Earth?', options: ['5', '6', '7', '8'], correctAnswer: 2, category: categoryMap['General Knowledge'], difficulty: 'easy' },
  { question: 'What is the largest ocean?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correctAnswer: 3, category: categoryMap['General Knowledge'], difficulty: 'easy' },
  { question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 1, category: categoryMap['General Knowledge'], difficulty: 'easy' },
  { question: 'How many bones are in the adult human body?', options: ['196', '206', '216', '226'], correctAnswer: 1, category: categoryMap['General Knowledge'], difficulty: 'medium' },

  // Science
  { question: 'What is the chemical symbol for water?', options: ['WA', 'H2O', 'HO2', 'W'], correctAnswer: 1, category: categoryMap['Science'], difficulty: 'easy' },
  { question: 'What is the speed of light (approx)?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'], correctAnswer: 0, category: categoryMap['Science'], difficulty: 'easy' },
  { question: 'What is Newton\'s Second Law?', options: ['F = mv', 'F = ma', 'E = mc²', 'a = v/t'], correctAnswer: 1, category: categoryMap['Science'], difficulty: 'medium' },
  { question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi Apparatus'], correctAnswer: 2, category: categoryMap['Science'], difficulty: 'easy' },

  // History
  { question: 'In which year did World War II end?', options: ['1943', '1944', '1945', '1946'], correctAnswer: 2, category: categoryMap['History'], difficulty: 'easy' },
  { question: 'Who was the first President of the United States?', options: ['Abraham Lincoln', 'Thomas Jefferson', 'John Adams', 'George Washington'], correctAnswer: 3, category: categoryMap['History'], difficulty: 'easy' },
  { question: 'The Great Wall of China was primarily built to protect against whom?', options: ['Mongols', 'Japanese', 'Koreans', 'Russians'], correctAnswer: 0, category: categoryMap['History'], difficulty: 'medium' },
  { question: 'Which empire was ruled by Julius Caesar?', options: ['Greek Empire', 'Ottoman Empire', 'Roman Empire', 'Byzantine Empire'], correctAnswer: 2, category: categoryMap['History'], difficulty: 'easy' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing data
    await Category.deleteMany({});
    await Question.deleteMany({});
    await User.deleteMany({ role: 'admin' });

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    const categoryMap = {};
    createdCategories.forEach(cat => { categoryMap[cat.name] = cat._id; });
    console.log(`✅ Created ${createdCategories.length} categories`);

    // Create questions
    const questions = getQuestions(categoryMap);
    await Question.insertMany(questions);
    console.log(`✅ Created ${questions.length} questions`);

    // Create admin user
    await User.create({
      username: 'admin',
      email: 'admin@quizapp.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('✅ Admin user created: admin@quizapp.com / admin123');

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seed();
