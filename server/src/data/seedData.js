/**
 * Sample content seeded into MongoDB: six courses with chapters, lessons and a
 * question bank (three questions per chapter). All text is original sample
 * educational content written for the EduSaathi demo.
 */

export const COURSES = [
  {
    slug: 'programming-fundamentals',
    title: 'Programming Fundamentals',
    description: 'Start from zero and learn how programs work: variables, conditions, loops, functions and your first tools for debugging.',
    category: 'Computer Science',
    level: 'beginner',
    hours: 12,
    icon: 'code',
    color: 'blue',
    chapters: [
      {
        title: 'Variables and Data Types',
        description: 'What a program is and how it stores and works with values.',
        lessons: [
          {
            title: 'What is a program?',
            minutes: 20,
            summary: 'A program is a set of precise instructions that a computer follows to turn input into output.',
            notes: 'A computer does exactly what you tell it — nothing more and nothing less. A program is the ordered list of steps written in a language the computer can run. Input is the data going in (a number, a name, a click), the algorithm is the sequence of steps, and output is the result.\n\nKey points:\n- Input → process → output is the basic shape of every program.\n- Computers follow instructions literally, so the order and the wording matter.\n- Code is written for people to read first and computers to run second.',
          },
          {
            title: 'Variables and data types',
            minutes: 25,
            summary: 'A variable is a named box that stores a value; its data type says what kind of value it can hold.',
            notes: 'A variable pairs a name with a value in memory, for example score = 75. The data type tells you what operations make sense: numbers can be added, strings (text) can be joined, booleans are true or false. Choosing a sensible type and name prevents many bugs early.\n\nKey points:\n- Variables have a name, a value and a type.\n- Common types: number, string, boolean.\n- Good names describe what the value means (totalMarks, not x).',
          },
          {
            title: 'Operators and expressions',
            minutes: 20,
            summary: 'Operators combine values into expressions: arithmetic, comparison and logical operations.',
            notes: 'Arithmetic operators (+, −, ×, /) compute numbers, comparison operators (==, <, >) produce a boolean, and logical operators (and, or, not) combine booleans. An expression is any valid combination of values, variables and operators that produces a result. Remember operator precedence: multiplication happens before addition, and brackets override it.\n\nKey points:\n- + − * / for numbers; == < > for comparisons.\n- == checks equality, = assigns a value.\n- Use brackets when the order matters.',
          },
        ],
      },
      {
        title: 'Control Flow',
        description: 'Decisions, repetition and reusable blocks of code.',
        lessons: [
          {
            title: 'If and else',
            minutes: 20,
            summary: 'Conditional statements run a block of code only when a condition is true.',
            notes: 'An if statement checks a boolean condition and runs one block when it is true; else runs another block when it is false. Conditions can be chained with else if. Keep conditions simple and readable — a good test is to read the line out loud as a sentence.\n\nKey points:\n- if (condition) { … } else { … }.\n- else if handles more than two cases in order.\n- The condition must evaluate to true or false.',
          },
          {
            title: 'Loops',
            minutes: 25,
            summary: 'Loops repeat a block of code while a condition holds or for every item in a collection.',
            notes: 'A for loop repeats a known number of times, and a while loop repeats while its condition stays true. Every loop needs a stopping condition — usually a counter that changes each time — or it runs forever. Loops over lists let you process each item in turn without repeating code.\n\nKey points:\n- for → a fixed number of repetitions; while → until a condition changes.\n- Make sure the loop variable changes each iteration.\n- Avoid changing the list you are looping over when you can.',
          },
          {
            title: 'Functions',
            minutes: 25,
            summary: 'A function names a reusable block of code that takes inputs and returns a result.',
            notes: 'Functions split a large program into small, testable pieces. Parameters are the inputs, return sends a value back, and calling the function by name runs it. A good function does one job and has a name that says what it does — for example average(numbers) instead of doStuff().\n\nKey points:\n- define → parameters → body → return value.\n- Functions remove repetition and make testing possible.\n- A function should do one thing well.',
          },
        ],
      },
      {
        title: 'Working with Data',
        description: 'Lists, strings and the habit of debugging.',
        lessons: [
          {
            title: 'Lists and strings',
            minutes: 20,
            summary: 'Lists store ordered collections of values; strings store text and can be sliced and joined.',
            notes: 'A list keeps items in order and is accessed by index starting at 0: items[0] is the first item. You can add, remove, sort and loop over lists. Strings behave like a sequence of characters — you can measure length, cut out a part and join strings with +.\n\nKey points:\n- Lists are ordered and mutable; index starts at 0.\n- len(list) gives the number of items.\n- Strings can be sliced and concatenated.',
          },
          {
            title: 'Debugging basics',
            minutes: 20,
            summary: 'Debugging is finding the difference between what you meant and what you wrote — print, read the error, test one change at a time.',
            notes: 'Errors come in three kinds: syntax errors (the code cannot run), runtime errors (it crashes while running) and logic errors (it runs but gives a wrong answer). Read the error message carefully — it names the line. Print or inspect the values at that point, form a hypothesis, and change one thing at a time.\n\nKey points:\n- Read the error message before changing code.\n- Print intermediate values to see what the program really does.\n- Change one thing and re-run; repeat.',
          },
        ],
      },
    ],
  },
  {
    slug: 'mathematics',
    title: 'Mathematics',
    description: 'Algebra, the first ideas of calculus and probability — explained with worked steps and practice problems.',
    category: 'Mathematics',
    level: 'intermediate',
    hours: 14,
    icon: 'sigma',
    color: 'violet',
    chapters: [
      {
        title: 'Algebra',
        description: 'Equations, quadratics and inequalities.',
        lessons: [
          {
            title: 'Linear equations',
            minutes: 20,
            summary: 'A linear equation has the variable to power 1, such as 2x + 3 = 11. Solving it means finding the value that makes both sides equal.',
            notes: 'Think of an equation as a balance scale: whatever you do to one side you must do to the other. For 2x + 3 = 11, subtract 3 from both sides to get 2x = 8, then divide by 2 to get x = 4. Always check the answer by substituting it back.\n\nKey points:\n- Undo addition before multiplication.\n- Apply the same operation to both sides.\n- Substitute the answer back to verify.',
          },
          {
            title: 'Quadratic equations',
            minutes: 25,
            summary: 'A quadratic equation has the form ax² + bx + c = 0 and can be solved by factorising or the quadratic formula.',
            notes: 'For x² − 5x + 6 = 0, factorise into (x − 2)(x − 3) = 0, so x = 2 or x = 3. When factorising fails use the formula x = (−b ± √(b² − 4ac)) / 2a. The discriminant D = b² − 4ac tells you how many real roots exist: positive → two, zero → one, negative → none.\n\nKey points:\n- Bring the equation to standard form ax² + bx + c = 0 first.\n- The quadratic formula solves every quadratic equation.\n- D > 0: two real roots; D = 0: one; D < 0: none.',
          },
          {
            title: 'Inequalities',
            minutes: 20,
            summary: 'An inequality compares two expressions with <, >, ≤ or ≥ and its solution is a range of values.',
            notes: 'Solve inequalities like equations, with one important rule: multiplying or dividing both sides by a negative number flips the inequality sign. The solution is written as an interval, for example x > 3 means every number greater than 3. On a number line an open circle marks a strict inequality and a filled circle marks ≤ or ≥.\n\nKey points:\n- Same steps as equations, but flip the sign when multiplying or dividing by a negative.\n- The answer is a range, not a single value.\n- Test a number from the range to check.',
          },
        ],
      },
      {
        title: 'Calculus Basics',
        description: 'Functions, limits and the meaning of the derivative.',
        lessons: [
          {
            title: 'Functions and limits',
            minutes: 20,
            summary: 'A function maps each input to exactly one output; a limit describes what a function approaches as the input gets closer to a value.',
            notes: 'f(x) = 2x + 1 is a function: give it an input and it returns one output. A limit asks what value the function approaches as x gets very close to some number, even if the function is not defined exactly there. Limits are the foundation of both the derivative and the integral.\n\nKey points:\n- A function gives exactly one output per input.\n- A limit is about getting close, not arriving.\n- The slope of a curve needs limits because we divide by a distance that tends to 0.',
          },
          {
            title: 'Derivatives',
            minutes: 30,
            summary: 'The derivative measures how fast a function changes at a point — it is the slope of the tangent line.',
            notes: 'The formal definition is f′(x) = lim(h→0) [f(x+h) − f(x)] / h. In practice the power rule does most of the work: d/dx (xⁿ) = n·xⁿ⁻¹. So d/dx (3x² + 4x) = 6x + 4. The derivative of a constant is 0, and a sum differentiates term by term.\n\nKey points:\n- Derivative = instantaneous rate of change = slope of the tangent.\n- Power rule: multiply by the power and reduce the power by one.\n- The derivative of a constant is zero.',
          },
          {
            title: 'Applications of derivatives',
            minutes: 25,
            summary: 'Derivatives find maximum and minimum values, tell where a function is increasing, and measure rates of change like speed.',
            notes: 'A positive derivative means the function is increasing, a negative one means decreasing, and a derivative of zero marks a maximum, minimum or flat point. If distance is given as a function of time, the derivative is speed. Gradient ascent and descent (used in machine learning) follow the same idea.\n\nKey points:\n- f′(x) > 0 → increasing; f′(x) < 0 → decreasing.\n- A turning point has f′(x) = 0.\n- Rate of change problems: differentiate the relation between two quantities.',
          },
        ],
      },
      {
        title: 'Probability and Statistics',
        description: 'Chance, averages and reading data.',
        lessons: [
          {
            title: 'Probability basics',
            minutes: 20,
            summary: 'Probability measures how likely an event is on a scale from 0 (impossible) to 1 (certain).',
            notes: 'For equally likely outcomes, P(event) = favourable outcomes ÷ total outcomes. A fair die gives P(even) = 3/6 = 1/2. The complement rule says P(not A) = 1 − P(A), and for independent events P(A and B) = P(A) × P(B).\n\nKey points:\n- Probability is always between 0 and 1.\n- P(not A) = 1 − P(A).\n- Multiply probabilities of independent events.',
          },
          {
            title: 'Mean, median and mode',
            minutes: 20,
            summary: 'Mean is the average, median is the middle value and mode is the most frequent value — each describes the centre of data differently.',
            notes: 'Mean = sum of values ÷ number of values. The median is the middle number once the data is sorted (or the average of the two middle numbers if the count is even). The mode is the value that appears most often. The mean is pulled by extreme values; the median is more robust.\n\nKey points:\n- Mean = total ÷ count.\n- Median = middle value after sorting.\n- Mode = most frequent value.',
          },
        ],
      },
    ],
  },
  {
    slug: 'data-structures',
    title: 'Data Structures',
    description: 'How data is stored and organised: arrays, linked lists, stacks, queues, sorting, searching, trees and graphs.',
    category: 'Computer Science',
    level: 'intermediate',
    hours: 16,
    icon: 'layers',
    color: 'indigo',
    chapters: [
      {
        title: 'Linear Structures',
        description: 'Arrays, linked lists, stacks and queues.',
        lessons: [
          {
            title: 'Arrays',
            minutes: 20,
            summary: 'An array stores items in order in contiguous memory and access by index takes constant time O(1).',
            notes: 'Elements sit next to each other in memory, so arr[i] is O(1). Searching an unsorted array is O(n); binary search on a sorted array is O(log n). Inserting or deleting in the middle is O(n) because the following items shift. Indexing starts at 0.\n\nKey points:\n- Access: O(1). Search: O(n). Middle insert/delete: O(n).\n- Best for fast lookup by position.\n- Python lists are dynamic arrays.',
          },
          {
            title: 'Linked lists',
            minutes: 25,
            summary: 'A linked list stores items in nodes connected by pointers — each node holds a value and a link to the next node.',
            notes: 'Inserting at the head or after a known node is O(1) because only pointers change. Reaching the i-th item takes O(n) because you must follow the chain from the head. Arrays win at random access; linked lists win at frequent insertion and deletion.\n\nKey points:\n- Node = value + next pointer.\n- Head insert: O(1); index access: O(n).\n- Use when you add and remove items often.',
          },
          {
            title: 'Stacks and queues',
            minutes: 20,
            summary: 'A stack follows Last-In-First-Out (LIFO) and a queue follows First-In-First-Out (FIFO).',
            notes: 'A stack pushes and pops at one end — the last item added is the first removed. A queue adds at the back and removes at the front. Stacks are used for undo, function calls and bracket matching; queues are used for scheduling, buffering and breadth-first search. Both support push/add and pop/remove in O(1).\n\nKey points:\n- Stack: LIFO — undo, recursion, brackets.\n- Queue: FIFO — printers, tasks, BFS.\n- Both operations are O(1).',
          },
        ],
      },
      {
        title: 'Sorting and Searching',
        description: 'Putting data in order and finding items quickly.',
        lessons: [
          {
            title: 'Sorting algorithms',
            minutes: 25,
            summary: 'Sorting arranges data in order; bubble, insertion and selection sort take O(n²), while merge and quick sort average O(n log n).',
            notes: 'Bubble sort repeatedly swaps neighbouring items that are out of order. Insertion sort builds a sorted part one item at a time and is fast on nearly sorted data. Merge sort splits, sorts and merges — stable, O(n log n), needs O(n) extra space. Quick sort partitions around a pivot and sorts in place, but can degrade to O(n²) with a poor pivot.\n\nKey points:\n- Simple sorts: O(n²) — fine for small data.\n- Merge and quick sort: O(n log n) average.\n- Merge is stable; quick sorts in place.',
          },
          {
            title: 'Binary search',
            minutes: 20,
            summary: 'Binary search finds an item in a sorted array by repeatedly halving the search range, in O(log n) time.',
            notes: 'Compare the target with the middle item. If it matches, done. If the target is smaller, search the left half; if larger, the right half. Each step roughly doubles the number of items you can search, so a million items need only about 20 comparisons. The array must be sorted first.\n\nKey points:\n- Two pointers: low and high; middle = (low + high) // 2.\n- Requires a sorted array.\n- O(log n) comparisons.',
          },
        ],
      },
      {
        title: 'Trees and Graphs',
        description: 'Hierarchies and networks.',
        lessons: [
          {
            title: 'Binary trees',
            minutes: 25,
            summary: 'A binary tree is a hierarchy in which each node has at most two children; a binary search tree keeps smaller values left and larger values right.',
            notes: 'The top node is the root, nodes with no children are leaves, and the height is the number of levels. In a binary search tree, an in-order traversal visits values in sorted order. Searching a balanced tree takes O(log n); a skewed tree degrades to O(n).\n\nKey points:\n- Each node has at most two children.\n- BST rule: left < node < right.\n- Balanced height is O(log n).',
          },
          {
            title: 'Graph basics',
            minutes: 25,
            summary: 'A graph is a set of vertices connected by edges and models networks such as roads, friendships and web links.',
            notes: 'Graphs can be directed (edges have a direction) or undirected, and weighted (edges carry a cost) or unweighted. Two standard traversals are breadth-first search (BFS), which explores level by level using a queue, and depth-first search (DFS), which goes deep using a stack or recursion. BFS finds shortest paths in unweighted graphs.\n\nKey points:\n- Graph = vertices + edges.\n- BFS uses a queue; DFS uses a stack/recursion.\n- BFS gives shortest paths when edges are unweighted.',
          },
        ],
      },
    ],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description: 'How machines learn from data: from the first idea of AI to neural networks, language models and responsible use.',
    category: 'Computer Science',
    level: 'advanced',
    hours: 18,
    icon: 'cpu',
    color: 'purple',
    chapters: [
      {
        title: 'Foundations',
        description: 'What AI and machine learning are.',
        lessons: [
          {
            title: 'What is AI?',
            minutes: 20,
            summary: 'Artificial intelligence is the field of building computer systems that can perform tasks that normally need human intelligence.',
            notes: 'AI covers perception (seeing and hearing), reasoning (deciding), natural language (understanding text and speech) and learning (improving from data). Modern AI is mostly machine learning: instead of writing rules by hand, we show examples and let the algorithm find patterns. Narrow AI solves specific tasks well; general AI does not exist yet.\n\nKey points:\n- AI = perception, reasoning, language and learning in machines.\n- Most modern AI is machine learning from data.\n- Today’s systems are narrow AI — good at one task.',
          },
          {
            title: 'Machine learning basics',
            minutes: 25,
            summary: 'Machine learning is a branch of AI where computers learn patterns from data and make predictions without being explicitly programmed for every task.',
            notes: 'In supervised learning you provide labelled examples — the model learns the mapping from input to output. Unsupervised learning finds groups in unlabelled data. Reinforcement learning learns by trial and error from rewards. The workflow is always the same: collect data, split into train and test, train the model, and evaluate on unseen data.\n\nKey points:\n- Supervised, unsupervised and reinforcement learning.\n- Train on part of the data, test on the rest.\n- Overfitting means memorising the training data instead of learning.',
          },
        ],
      },
      {
        title: 'Neural Networks',
        description: 'Layers, weights and learning from errors.',
        lessons: [
          {
            title: 'Neurons and layers',
            minutes: 25,
            summary: 'A neural network is made of layers of neurons; each neuron multiplies inputs by weights, adds a bias and applies an activation function.',
            notes: 'The first layer receives the input, hidden layers combine features, and the output layer gives the answer. Activation functions such as ReLU add non-linearity so the network can learn curved patterns. Deep learning means networks with many hidden layers.\n\nKey points:\n- Neuron: weights, bias, activation.\n- Layers: input → hidden → output.\n- Non-linear activation lets the network learn complex patterns.',
          },
          {
            title: 'Training with backpropagation',
            minutes: 30,
            summary: 'Training adjusts the weights so the network’s error gets smaller: forward pass → loss → backpropagation → update weights.',
            notes: 'The forward pass computes a prediction. A loss function compares it with the correct answer. Backpropagation sends the error backwards through the layers and computes the gradient for each weight. Gradient descent then nudges each weight in the direction that reduces the error. Repeat over many examples (epochs) until the loss stops improving.\n\nKey points:\n- Forward pass → loss → backward pass → weight update.\n- Gradient descent moves weights to reduce the error.\n- Too many epochs can overfit; use a validation set.',
          },
        ],
      },
      {
        title: 'AI in Practice',
        description: 'Language models and responsible AI.',
        lessons: [
          {
            title: 'NLP and language models',
            minutes: 25,
            summary: 'Natural language processing lets machines understand and generate human language.',
            notes: 'NLP tasks include translation, summarisation, question answering and chatbots. Older systems used rules and word counts; modern language models learn statistics of language from huge text corpora and predict the next token. They are powerful but can be confidently wrong ("hallucinate"), so grounding on reliable sources and checking outputs matters.\n\nKey points:\n- NLP = understanding and generating human language.\n- Language models predict the next token from patterns.\n- Always verify model output — it can be wrong with confidence.',
          },
          {
            title: 'Responsible AI',
            minutes: 20,
            summary: 'Responsible AI means building systems that are fair, safe, transparent and respectful of privacy.',
            notes: 'Bias in data becomes bias in predictions, so datasets must be checked. Privacy means collecting only what is needed and protecting it. Transparency means users should know when they are talking to an AI. Safety includes refusing harmful requests and saying "I don’t know" when unsure. Human oversight stays in the loop for important decisions.\n\nKey points:\n- Check for bias in data and outcomes.\n- Protect privacy and minimise data collection.\n- Say when the system is unsure; keep a human in the loop.',
          },
        ],
      },
    ],
  },
  {
    slug: 'database-management',
    title: 'Database Management',
    description: 'How relational databases store data safely: tables, keys, SQL, ER modelling, normalisation and transactions.',
    category: 'Computer Science',
    level: 'intermediate',
    hours: 12,
    icon: 'database',
    color: 'blue',
    chapters: [
      {
        title: 'Relational Model',
        description: 'Tables, keys and the SQL language.',
        lessons: [
          {
            title: 'Tables and keys',
            minutes: 20,
            summary: 'A relational database stores data in tables of rows and columns; a primary key uniquely identifies each row and a foreign key links to another table.',
            notes: 'Each row is one record and each column is one field. The primary key is unique and never empty (e.g. student_id). A foreign key is a column that refers to a primary key in another table, creating a relationship between them. Enforcing keys prevents duplicate and orphan records.\n\nKey points:\n- Row = record; column = field.\n- Primary key: unique identifier of a row.\n- Foreign key: link to another table’s primary key.',
          },
          {
            title: 'SQL basics',
            minutes: 25,
            summary: 'SQL is the language for creating tables (DDL) and reading or changing data (DML: SELECT, INSERT, UPDATE, DELETE).',
            notes: 'SELECT columns FROM table WHERE condition ORDER BY column LIMIT n; is the most common query. WHERE filters rows, ORDER BY sorts them, and LIMIT keeps the first n. INSERT adds rows, UPDATE changes them and DELETE removes them. Always use parameterised queries so user input is never treated as SQL code.\n\nKey points:\n- SELECT … FROM … WHERE … ORDER BY … LIMIT.\n- INSERT / UPDATE / DELETE change data.\n- Use parameters (?) to prevent SQL injection.',
          },
        ],
      },
      {
        title: 'Design',
        description: 'Modelling data and removing redundancy.',
        lessons: [
          {
            title: 'ER modelling',
            minutes: 25,
            summary: 'An entity–relationship diagram shows the entities (things) in a system, their attributes and the relationships between them.',
            notes: 'Entities become tables: a Student, a Course, an Enrollment. Attributes become columns. Relationships are drawn with lines and cardinality: one-to-one, one-to-many or many-to-many. A many-to-many relationship needs a linking (junction) table such as enrollments(student_id, course_id).\n\nKey points:\n- Entity → table, attribute → column.\n- Cardinality: 1:1, 1:N, M:N.\n- Many-to-many needs a junction table.',
          },
          {
            title: 'Normalization',
            minutes: 25,
            summary: 'Normalization organises tables to remove repeated data: 1NF (atomic values), 2NF (no partial dependency) and 3NF (no transitive dependency).',
            notes: 'If the same course name is repeated in many rows, a spelling change must be made everywhere — a source of errors. 1NF splits lists into rows so every cell holds one value. 2NF removes columns that depend on only part of a composite key. 3NF removes columns that depend on another non-key column. The result is smaller, consistent tables joined by keys.\n\nKey points:\n- 1NF: one value per cell.\n- 2NF: no partial dependency on part of a key.\n- 3NF: no transitive dependency between non-key columns.',
          },
        ],
      },
      {
        title: 'Queries and Transactions',
        description: 'Joining tables and keeping data consistent.',
        lessons: [
          {
            title: 'SQL joins',
            minutes: 25,
            summary: 'A join combines rows from two tables using a common column. INNER JOIN keeps matches; LEFT JOIN keeps all rows of the left table.',
            notes: 'SELECT students.name, marks.score FROM students JOIN marks ON students.id = marks.student_id returns only students who have marks. Replace JOIN with LEFT JOIN to include students with no marks too (their score is NULL). RIGHT JOIN is the mirror image, and FULL OUTER JOIN keeps unmatched rows from both sides.\n\nKey points:\n- ON states the linking column: t1.key = t2.key.\n- INNER JOIN = matching rows only.\n- LEFT JOIN = all left rows + matches.',
          },
          {
            title: 'Transactions and ACID',
            minutes: 20,
            summary: 'A transaction groups several operations so that either all of them happen or none do; ACID describes the guarantees.',
            notes: 'Transferring money means debiting one account and crediting another — both or neither. Atomicity means all-or-nothing, consistency keeps the rules, isolation hides uncommitted changes from others, and durability keeps committed data even after a crash. In SQL: BEGIN, then the statements, then COMMIT (or ROLLBACK on error).\n\nKey points:\n- Transaction = all-or-nothing group of operations.\n- ACID: atomicity, consistency, isolation, durability.\n- COMMIT saves; ROLLBACK undoes.',
          },
        ],
      },
    ],
  },
  {
    slug: 'science',
    title: 'Science',
    description: 'Core ideas of physics, biology and chemistry with formulas and everyday examples.',
    category: 'Science',
    level: 'beginner',
    hours: 12,
    icon: 'atom',
    color: 'emerald',
    chapters: [
      {
        title: 'Physics',
        description: 'Forces, motion and energy.',
        lessons: [
          {
            title: "Newton's laws of motion",
            minutes: 20,
            summary: "Newton's three laws explain how forces change motion: inertia, F = ma, and equal and opposite reactions.",
            notes: 'First law: an object keeps its state of rest or uniform motion unless a net force acts. Second law: net force = mass × acceleration (F = ma). Third law: every action has an equal and opposite reaction, acting on a different body. Example: a 5 kg box pushed with 20 N accelerates at 20/5 = 4 m/s².\n\nKey points:\n- Inertia: objects resist changes in motion.\n- F = ma connects force, mass and acceleration.\n- Action and reaction act on different bodies.',
          },
          {
            title: 'Work, energy and power',
            minutes: 20,
            summary: 'Work is force times distance; energy is the ability to do work; power is the rate of doing work.',
            notes: 'Work W = F × d when the force is along the displacement. Kinetic energy = ½mv², potential energy = mgh, and power P = W/t measured in watts. Energy is conserved: it changes form but is not created or destroyed. Lifting a 10 kg bag 2 m takes 10 × 9.8 × 2 = 196 J of work.\n\nKey points:\n- W = F × d (cos θ for an angle).\n- KE = ½mv²; PE = mgh.\n- P = W ÷ t, in watts.',
          },
        ],
      },
      {
        title: 'Biology',
        description: 'How plants and the human body work.',
        lessons: [
          {
            title: 'Photosynthesis',
            minutes: 20,
            summary: 'Photosynthesis is how green plants make glucose from carbon dioxide and water using light energy absorbed by chlorophyll, releasing oxygen.',
            notes: 'It happens in chloroplasts in leaf cells: water enters from the roots, carbon dioxide diffuses through the stomata, and chlorophyll captures sunlight. Overall equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. The light reactions split water and release oxygen; the Calvin cycle fixes carbon dioxide into glucose.\n\nKey points:\n- Raw materials: CO₂ and water; energy: sunlight.\n- Chlorophyll absorbs the light.\n- Products: glucose and oxygen.',
          },
          {
            title: 'Human digestive system',
            minutes: 20,
            summary: 'The digestive system breaks food into nutrients: mouth → oesophagus → stomach → small intestine → large intestine, with the liver and pancreas adding juices.',
            notes: 'Digestion begins in the mouth with teeth and amylase in saliva. The stomach uses acid and pepsin to start protein digestion. In the small intestine bile emulsifies fats and pancreatic enzymes finish digestion; villi absorb nutrients. The large intestine absorbs water and forms waste.\n\nKey points:\n- Enzymes digest carbohydrates, proteins and fats.\n- Small intestine: main absorption through villi.\n- Large intestine: absorbs water.',
          },
        ],
      },
      {
        title: 'Chemistry',
        description: 'Atoms, bonds and acids.',
        lessons: [
          {
            title: 'Atomic structure',
            minutes: 20,
            summary: 'An atom has a nucleus of protons and neutrons surrounded by electrons; the atomic number is the number of protons.',
            notes: 'Protons are positive, neutrons neutral and electrons negative. In a neutral atom the number of electrons equals the number of protons. The mass number = protons + neutrons. Electrons fill shells 2, 8, 8 — the outermost electrons decide how an atom bonds.\n\nKey points:\n- Atomic number = protons.\n- Mass number = protons + neutrons.\n- Valence electrons determine chemical behaviour.',
          },
          {
            title: 'Acids, bases and salts',
            minutes: 20,
            summary: 'Acids release H⁺ ions (pH below 7), bases accept them (pH above 7), and an acid with a base gives a salt and water.',
            notes: 'Acids turn blue litmus red; bases turn red litmus blue. Neutralisation: acid + base → salt + water, for example HCl + NaOH → NaCl + H₂O. The pH scale runs from 0 to 14; a change of one pH unit means a ten-fold change in H⁺ concentration.\n\nKey points:\n- pH < 7 acidic, = 7 neutral, > 7 basic.\n- Acid + base → salt + water.\n- Litmus paper tests the type; pH paper the strength.',
          },
        ],
      },
    ],
  },
];

/** Questions keyed by course slug and chapter title (the quiz "topic"). */
export const QUESTIONS = [
  // ---------------- Programming Fundamentals ----------------
  { courseSlug: 'programming-fundamentals', topic: 'Variables and Data Types', question: 'Which of these is a good variable name for a student\'s total marks?', options: ['x', 'totalMarks', 'a1', 'helper'], answerIndex: 1, explanation: 'A good name describes what the value means. totalMarks says exactly what it holds; x and a1 say nothing.', difficulty: 'easy' },
  { courseSlug: 'programming-fundamentals', topic: 'Variables and Data Types', question: 'What data type is the value true?', options: ['Number', 'String', 'Boolean', 'List'], answerIndex: 2, explanation: 'true and false are Boolean values — they represent a condition that is either right or wrong.', difficulty: 'easy' },
  { courseSlug: 'programming-fundamentals', topic: 'Variables and Data Types', question: 'In the expression 2 + 3 * 4, which operation happens first?', options: ['2 + 3, because it is on the left', '3 * 4, because multiplication has higher precedence', 'Both at the same time', '4 is ignored'], answerIndex: 1, explanation: 'Multiplication has higher precedence than addition, so 3 * 4 = 12 and then 2 + 12 = 14. Brackets override precedence.', difficulty: 'medium' },
  { courseSlug: 'programming-fundamentals', topic: 'Control Flow', question: 'Which statement runs a block of code only when its condition is true?', options: ['for', 'if', 'return', 'print'], answerIndex: 1, explanation: 'An if statement checks a condition and runs its block only when the condition evaluates to true.', difficulty: 'easy' },
  { courseSlug: 'programming-fundamentals', topic: 'Control Flow', question: 'What is a common cause of an infinite loop?', options: ['Using a for loop', 'A loop condition that never becomes false', 'Calling a function inside the loop', 'Printing inside the loop'], answerIndex: 1, explanation: 'A while loop repeats until its condition is false. If the condition never changes (for example the counter is never updated), the loop never ends.', difficulty: 'medium' },
  { courseSlug: 'programming-fundamentals', topic: 'Control Flow', question: 'What does a function return?', options: ['Nothing ever', 'A value back to the place where it was called', 'The program exit code', 'A new variable type'], answerIndex: 1, explanation: 'The return statement sends a value back to the caller; the caller can store or use that result.', difficulty: 'easy' },
  { courseSlug: 'programming-fundamentals', topic: 'Working with Data', question: 'In the list items = ["pen", "book", "bag"], what is items[1]?', options: ['"pen"', '"book"', '"bag"', '1'], answerIndex: 1, explanation: 'Indexing starts at 0, so items[0] is "pen" and items[1] is "book".', difficulty: 'easy' },
  { courseSlug: 'programming-fundamentals', topic: 'Working with Data', question: 'A program runs but gives a wrong answer. What kind of error is this?', options: ['Syntax error', 'Runtime error', 'Logic error', 'Typing error'], answerIndex: 2, explanation: 'A logic error means the code runs without crashing but computes the wrong result. Printing intermediate values helps find it.', difficulty: 'medium' },
  { courseSlug: 'programming-fundamentals', topic: 'Working with Data', question: 'What is the best first step when you see an error message?', options: ['Rewrite the whole program', 'Read the message and find the line it names', 'Delete the function', 'Ignore it and run again'], answerIndex: 1, explanation: 'The error message names the problem and usually the line number — reading it carefully points straight to the fix.', difficulty: 'easy' },

  // ---------------- Mathematics ----------------
  { courseSlug: 'mathematics', topic: 'Algebra', question: 'Solve for x: 2x + 3 = 11', options: ['x = 4', 'x = 7', 'x = 5.5', 'x = 14'], answerIndex: 0, explanation: 'Subtract 3 from both sides: 2x = 8. Divide both sides by 2: x = 4.', difficulty: 'easy' },
  { courseSlug: 'mathematics', topic: 'Algebra', question: 'What are the roots of x² − 5x + 6 = 0?', options: ['2 and 3', '−2 and −3', '1 and 6', '−1 and −6'], answerIndex: 0, explanation: 'x² − 5x + 6 = (x − 2)(x − 3), so x = 2 or x = 3.', difficulty: 'medium' },
  { courseSlug: 'mathematics', topic: 'Algebra', question: 'If you multiply both sides of an inequality by −2, what must you do?', options: ['Nothing changes', 'Reverse the inequality sign', 'Add 2 to both sides', 'Square both sides'], answerIndex: 1, explanation: 'Multiplying or dividing by a negative number flips the inequality sign, so 3 < 5 becomes −6 > −10.', difficulty: 'medium' },
  { courseSlug: 'mathematics', topic: 'Calculus Basics', question: 'What is the derivative of x³?', options: ['3x²', 'x²', '3x', 'x⁴/4'], answerIndex: 0, explanation: 'By the power rule, d/dx (xⁿ) = n·xⁿ⁻¹ with n = 3, so the derivative is 3x².', difficulty: 'easy' },
  { courseSlug: 'mathematics', topic: 'Calculus Basics', question: 'What is the derivative of the constant 7?', options: ['7', '1', '0', '7x'], answerIndex: 2, explanation: 'A constant does not change, so its rate of change is 0.', difficulty: 'easy' },
  { courseSlug: 'mathematics', topic: 'Calculus Basics', question: 'If f(x) = 3x² + 4x, what is f′(x)?', options: ['6x + 4', '3x + 4', '6x', '6x² + 4'], answerIndex: 0, explanation: 'd/dx (3x²) = 6x and d/dx (4x) = 4, so f′(x) = 6x + 4.', difficulty: 'medium' },
  { courseSlug: 'mathematics', topic: 'Probability and Statistics', question: 'A fair die is rolled once. What is the probability of getting a number greater than 4?', options: ['1/3', '1/2', '2/3', '1/6'], answerIndex: 0, explanation: 'The favourable outcomes are 5 and 6 — 2 out of 6, which is 1/3.', difficulty: 'medium' },
  { courseSlug: 'mathematics', topic: 'Probability and Statistics', question: 'What is the median of 4, 9, 2, 7, 12?', options: ['7', '9', '4', '6.8'], answerIndex: 0, explanation: 'Sort the data: 2, 4, 7, 9, 12. The middle value is 7 (the mean would be 6.8).', difficulty: 'easy' },
  { courseSlug: 'mathematics', topic: 'Probability and Statistics', question: 'If P(A) = 0.3, what is P(not A)?', options: ['0.3', '0.5', '0.7', '1.3'], answerIndex: 2, explanation: 'P(not A) = 1 − P(A) = 1 − 0.3 = 0.7.', difficulty: 'easy' },

  // ---------------- Data Structures ----------------
  { courseSlug: 'data-structures', topic: 'Linear Structures', question: 'What is the time complexity of accessing an array element by index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], answerIndex: 0, explanation: 'The address is computed directly from the index, so access takes constant time.', difficulty: 'medium' },
  { courseSlug: 'data-structures', topic: 'Linear Structures', question: 'Which data structure follows First-In-First-Out (FIFO)?', options: ['Stack', 'Queue', 'Tree', 'Graph'], answerIndex: 1, explanation: 'A queue adds at the back and removes from the front — first in, first out. A stack is LIFO.', difficulty: 'easy' },
  { courseSlug: 'data-structures', topic: 'Linear Structures', question: 'In a singly linked list, what does each node store?', options: ['Only a value', 'A value and a pointer to the next node', 'Two arrays', 'An index number'], answerIndex: 1, explanation: 'Each node stores its value and a link (pointer) to the next node, which is how the list is chained together.', difficulty: 'medium' },
  { courseSlug: 'data-structures', topic: 'Sorting and Searching', question: 'What is the average time complexity of merge sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], answerIndex: 1, explanation: 'Merge sort splits the list in half (log n levels) and merges in linear time at each level: O(n log n).', difficulty: 'medium' },
  { courseSlug: 'data-structures', topic: 'Sorting and Searching', question: 'Binary search can be applied to an array only if it is:', options: ['Empty', 'Sorted', 'Unsorted', 'Two-dimensional'], answerIndex: 1, explanation: 'Binary search halves the search range by comparing with the middle item, which only works when the array is sorted.', difficulty: 'easy' },
  { courseSlug: 'data-structures', topic: 'Sorting and Searching', question: 'Which algorithm is stable and needs O(n) extra memory?', options: ['Merge sort', 'Quick sort', 'Selection sort', 'Bubble sort'], answerIndex: 0, explanation: 'Merge sort keeps the relative order of equal items (stable) and uses a temporary array of size n while merging.', difficulty: 'hard' },
  { courseSlug: 'data-structures', topic: 'Trees and Graphs', question: 'In a binary search tree, where are values smaller than a node stored?', options: ['In the right subtree', 'In the left subtree', 'At the root', 'In a separate list'], answerIndex: 1, explanation: 'The BST rule is: left subtree values < node < right subtree values. That is why an in-order traversal visits them sorted.', difficulty: 'medium' },
  { courseSlug: 'data-structures', topic: 'Trees and Graphs', question: 'Which traversal uses a queue and explores a graph level by level?', options: ['Depth-first search', 'Breadth-first search', 'Binary search', 'Merge sort'], answerIndex: 1, explanation: 'Breadth-first search (BFS) uses a queue: it visits all neighbours of a node before moving to the next level.', difficulty: 'medium' },
  { courseSlug: 'data-structures', topic: 'Trees and Graphs', question: 'A balanced binary tree with n nodes has a height of about:', options: ['n', 'log₂ n', 'n²', '√n'], answerIndex: 1, explanation: 'In a balanced tree each level doubles the number of nodes, so the height is about log₂ n — that is why search is O(log n).', difficulty: 'medium' },

  // ---------------- Artificial Intelligence ----------------
  { courseSlug: 'artificial-intelligence', topic: 'Foundations', question: 'Which kind of machine learning uses labelled examples?', options: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Random search'], answerIndex: 0, explanation: 'Supervised learning trains on input–output pairs where the correct label is known.', difficulty: 'easy' },
  { courseSlug: 'artificial-intelligence', topic: 'Foundations', question: 'What does "overfitting" mean?', options: ['The model is too simple to learn', 'The model memorises training data and performs poorly on new data', 'The data is not loaded', 'The model trains too fast'], answerIndex: 1, explanation: 'An overfitted model fits the training examples almost perfectly but does not generalise — test accuracy is much lower.', difficulty: 'medium' },
  { courseSlug: 'artificial-intelligence', topic: 'Foundations', question: 'What is reinforcement learning?', options: ['Learning from labelled examples', 'Learning by trial and error from rewards', 'Sorting data', 'Writing rules by hand'], answerIndex: 1, explanation: 'Reinforcement learning learns a policy by taking actions and receiving rewards or penalties from the environment.', difficulty: 'medium' },
  { courseSlug: 'artificial-intelligence', topic: 'Neural Networks', question: 'What does a single neuron do before applying the activation function?', options: ['Multiplies inputs by weights, adds a bias and sums them', 'Sorts the inputs', 'Deletes the smallest input', 'Runs a SQL query'], answerIndex: 0, explanation: 'A neuron computes the weighted sum of its inputs plus a bias, then passes that value through an activation function.', difficulty: 'medium' },
  { courseSlug: 'artificial-intelligence', topic: 'Neural Networks', question: 'What is the purpose of backpropagation?', options: ['To add more layers', 'To send the error backwards and compute the gradient for each weight', 'To shuffle the data', 'To convert images to text'], answerIndex: 1, explanation: 'Backpropagation applies the chain rule from the output layer backwards so every weight gets a gradient used to reduce the loss.', difficulty: 'medium' },
  { courseSlug: 'artificial-intelligence', topic: 'Neural Networks', question: 'Why do neural networks need a non-linear activation function?', options: ['To make training slower', 'So the network can learn non-linear patterns', 'To increase memory use', 'To avoid using weights'], answerIndex: 1, explanation: 'Without non-linearity, stacking layers would collapse into a single linear transformation — the network could not learn curves.', difficulty: 'hard' },
  { courseSlug: 'artificial-intelligence', topic: 'AI in Practice', question: 'A language model gives a confident but wrong answer. What is this problem called?', options: ['Overfitting', 'Hallucination', 'Latency', 'Compression'], answerIndex: 1, explanation: 'A hallucination is text that reads smoothly but is factually wrong; language models predict likely text, not verified facts.', difficulty: 'medium' },
  { courseSlug: 'artificial-intelligence', topic: 'AI in Practice', question: 'Which practice shows responsible AI?', options: ['Hiding that the user is talking to an AI', 'Checking data for bias and protecting user privacy', 'Collecting every piece of personal data available', 'Never admitting uncertainty'], answerIndex: 1, explanation: 'Responsible AI includes checking for bias, minimising and protecting personal data, being transparent and admitting uncertainty.', difficulty: 'easy' },
  { courseSlug: 'artificial-intelligence', topic: 'AI in Practice', question: 'What does "human in the loop" mean?', options: ['A person reviews or approves important AI decisions', 'A person types the code by hand', 'The AI runs only at night', 'Humans and AI cannot work together'], answerIndex: 0, explanation: 'Keeping a human in the loop means important decisions are reviewed or approved by a person rather than taken solely by the model.', difficulty: 'easy' },

  // ---------------- Database Management ----------------
  { courseSlug: 'database-management', topic: 'Relational Model', question: 'Which column uniquely identifies each row of a table?', options: ['Foreign key', 'Primary key', 'Index', 'Row number'], answerIndex: 1, explanation: 'A primary key is unique for every row and cannot be NULL — for example student_id in a students table.', difficulty: 'easy' },
  { courseSlug: 'database-management', topic: 'Relational Model', question: 'Which SQL statement retrieves data from a table?', options: ['GET', 'SELECT', 'FETCH', 'OPEN'], answerIndex: 1, explanation: 'SELECT chooses columns and rows: SELECT name FROM students WHERE score > 80;', difficulty: 'easy' },
  { courseSlug: 'database-management', topic: 'Relational Model', question: 'What is the best defence against SQL injection?', options: ['Hiding table names', 'Parameterised queries', 'Longer passwords', 'Using uppercase SQL'], answerIndex: 1, explanation: 'Parameterised queries send user input as data, never as SQL code, so injected text cannot change the query.', difficulty: 'medium' },
  { courseSlug: 'database-management', topic: 'Design', question: 'A many-to-many relationship between students and courses is stored using:', options: ['A column of lists in students', 'A linking (junction) table such as enrollments', 'A text file', 'A single foreign key on one side'], answerIndex: 1, explanation: 'A many-to-many relationship needs a junction table whose rows hold student_id and course_id together.', difficulty: 'medium' },
  { courseSlug: 'database-management', topic: 'Design', question: 'What does first normal form (1NF) require?', options: ['Every column holds a single atomic value', 'No tables at all', 'Only one table', 'Every column must be numeric'], answerIndex: 0, explanation: '1NF requires atomic values — no lists or repeating groups inside a cell. Each cell holds one value.', difficulty: 'medium' },
  { courseSlug: 'database-management', topic: 'Design', question: 'Which normal form removes transitive dependencies between non-key columns?', options: ['1NF', '2NF', '3NF', 'BCNF only'], answerIndex: 2, explanation: '3NF removes columns that depend on another non-key column, not only on the key.', difficulty: 'hard' },
  { courseSlug: 'database-management', topic: 'Queries and Transactions', question: 'Which join returns only rows that match in both tables?', options: ['INNER JOIN', 'LEFT JOIN', 'FULL JOIN', 'CROSS JOIN'], answerIndex: 0, explanation: 'INNER JOIN keeps only rows where the ON condition matches in both tables.', difficulty: 'easy' },
  { courseSlug: 'database-management', topic: 'Queries and Transactions', question: 'What does the A in ACID (transaction properties) stand for?', options: ['Availability', 'Atomicity', 'Authentication', 'Aggregation'], answerIndex: 1, explanation: 'Atomicity means a transaction happens completely or not at all — for example, a money transfer cannot debit only one account.', difficulty: 'medium' },
  { courseSlug: 'database-management', topic: 'Queries and Transactions', question: 'Which SQL keyword saves a transaction permanently?', options: ['SAVE', 'COMMIT', 'WRITE', 'APPLY'], answerIndex: 1, explanation: 'COMMIT makes all changes in the transaction permanent; ROLLBACK undoes them before that.', difficulty: 'easy' },

  // ---------------- Science ----------------
  { courseSlug: 'science', topic: 'Physics', question: 'A 4 kg object experiences a net force of 12 N. What is its acceleration?', options: ['3 m/s²', '48 m/s²', '0.33 m/s²', '8 m/s²'], answerIndex: 0, explanation: 'By Newton\'s second law, a = F ÷ m = 12 ÷ 4 = 3 m/s².', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Physics', question: 'Which law explains why a passenger lurches forward when a bus stops suddenly?', options: ['First law (inertia)', 'Second law', 'Third law', 'Law of gravitation'], answerIndex: 0, explanation: 'The passenger keeps moving forward because of inertia — the first law.', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Physics', question: 'What is the kinetic energy of a 2 kg ball moving at 3 m/s?', options: ['9 J', '6 J', '18 J', '3 J'], answerIndex: 0, explanation: 'KE = ½mv² = ½ × 2 × 3² = 9 J.', difficulty: 'medium' },
  { courseSlug: 'science', topic: 'Biology', question: 'Which gas do plants take in during photosynthesis?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], answerIndex: 1, explanation: 'Plants take in carbon dioxide from the air through the stomata, and release oxygen.', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Biology', question: 'Where does most digestion and absorption happen?', options: ['Stomach', 'Small intestine', 'Large intestine', 'Oesophagus'], answerIndex: 1, explanation: 'Most digestion is completed in the small intestine and nutrients are absorbed through its villi.', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Biology', question: 'Which organelle carries out photosynthesis?', options: ['Mitochondrion', 'Chloroplast', 'Nucleus', 'Ribosome'], answerIndex: 1, explanation: 'Chloroplasts contain chlorophyll and are the site of photosynthesis in plant cells.', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Chemistry', question: 'The atomic number of an atom tells you the number of:', options: ['Neutrons', 'Protons', 'Electrons and neutrons', 'Shells'], answerIndex: 1, explanation: 'Atomic number = number of protons in the nucleus; in a neutral atom it also equals the number of electrons.', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Chemistry', question: 'What is formed when an acid reacts with a base?', options: ['Only water', 'Salt and water', 'Only salt', 'Gas and salt'], answerIndex: 1, explanation: 'Neutralisation: acid + base → salt + water, for example HCl + NaOH → NaCl + H₂O.', difficulty: 'easy' },
  { courseSlug: 'science', topic: 'Chemistry', question: 'A solution has a pH of 3. It is:', options: ['Acidic', 'Basic', 'Neutral', 'A salt'], answerIndex: 0, explanation: 'On the pH scale, below 7 is acidic, 7 is neutral and above 7 is basic.', difficulty: 'easy' },
];

/** Demo accounts created by the seed script. */
export const DEMO_USERS = {
  student: { name: 'Aarav Sharma', email: 'demo@edusaathi.app', password: 'Demo@1234' },
  admin: { name: 'Priya Nair', email: 'admin@edusaathi.app', password: 'Admin@1234' },
};
