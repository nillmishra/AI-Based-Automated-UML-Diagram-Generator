// diagramTemplates.js - TODO: Implement functionality
export const diagramTypes = [
  {
    id: 'class',
    name: 'Class Diagram',
    icon: '🏗️',
    description: 'Show classes, attributes, methods, and relationships',
    placeholder: 'Describe your system classes. Example:\n\nAn e-commerce system with:\n- User class with name, email, and password\n- Product class with title, price, and description\n- Order class that connects users to products\n- Each user can have multiple orders\n- Each order can contain multiple products',
    color: '#6366f1'
  },
  {
    id: 'sequence',
    name: 'Sequence Diagram',
    icon: '🔄',
    description: 'Show interactions between objects over time',
    placeholder: 'Describe the interaction flow. Example:\n\nUser login flow:\n1. User enters credentials on the login page\n2. Frontend sends POST request to Auth API\n3. Auth API validates credentials with the Database\n4. Database returns user data\n5. Auth API generates JWT token\n6. Token is sent back to the frontend\n7. Frontend stores token and redirects to dashboard',
    color: '#0ea5e9'
  },
  {
    id: 'usecase',
    name: 'Use Case Diagram',
    icon: '👤',
    description: 'Show system functionality from user perspective',
    placeholder: 'Describe actors and their use cases. Example:\n\nLibrary Management System:\n- Librarian can add books, remove books, manage members\n- Member can search books, borrow books, return books, pay fines\n- Admin can manage librarians, generate reports, configure system\n- System sends overdue notifications automatically',
    color: '#10b981'
  },
  {
    id: 'activity',
    name: 'Activity Diagram',
    icon: '📊',
    description: 'Show workflow or process flow',
    placeholder: 'Describe the process/workflow. Example:\n\nOnline order processing:\n1. Customer places order\n2. System checks inventory\n3. If in stock: process payment\n   - If payment succeeds: confirm order, ship item\n   - If payment fails: notify customer\n4. If out of stock: add to waitlist, notify customer\n5. After shipping: send tracking info, update inventory',
    color: '#f59e0b'
  },
  {
    id: 'state',
    name: 'State Diagram',
    icon: '🔀',
    description: 'Show states and transitions of an object',
    placeholder: 'Describe the states and transitions. Example:\n\nOrder states:\n- New: initial state when order is created\n- Confirmed: after payment is verified\n- Processing: when warehouse starts packing\n- Shipped: when handed to delivery partner\n- Delivered: when customer receives the order\n- Cancelled: can happen from New or Confirmed states\n- Returned: can happen within 7 days of delivery',
    color: '#8b5cf6'
  },
  {
    id: 'er',
    name: 'ER Diagram',
    icon: '🗄️',
    description: 'Show database entities and relationships',
    placeholder: 'Describe your database entities. Example:\n\nBlog database:\n- Users table: id, username, email, password, created_at\n- Posts table: id, title, content, author_id, category_id, published_at\n- Categories table: id, name, description\n- Comments table: id, post_id, user_id, content, created_at\n- Tags table: id, name\n- Posts can have multiple tags (many-to-many)',
    color: '#ec4899'
  },
  {
    id: 'flowchart',
    name: 'Flowchart',
    icon: '📋',
    description: 'General purpose flow diagram',
    placeholder: 'Describe your process flow. Example:\n\nUser registration process:\n1. Start at registration page\n2. User fills in name, email, password\n3. Validate email format\n4. Check if email already exists\n5. If exists: show error, go back to form\n6. If new: hash password, create account\n7. Send verification email\n8. Show success message',
    color: '#14b8a6'
  },
  {
    id: 'gantt',
    name: 'Gantt Chart',
    icon: '📅',
    description: 'Show project timeline and tasks',
    placeholder: 'Describe your project tasks. Example:\n\nWebsite Redesign Project:\n- Phase 1 - Research: 2 weeks\n  - User interviews: 1 week\n  - Competitor analysis: 1 week (parallel)\n- Phase 2 - Design: 3 weeks (after research)\n  - Wireframes: 1 week\n  - Visual design: 2 weeks\n- Phase 3 - Development: 4 weeks (after design)\n  - Frontend: 3 weeks\n  - Backend: 3 weeks (parallel)\n  - Integration: 1 week',
    color: '#f97316'
  },
  {
    id: 'mindmap',
    name: 'Mind Map',
    icon: '🧠',
    description: 'Organize ideas hierarchically',
    placeholder: 'Describe the mind map structure. Example:\n\nWeb Development:\n- Frontend: HTML, CSS, JavaScript, React, Vue, Angular\n- Backend: Node.js, Python, Java, Go\n- Database: SQL (PostgreSQL, MySQL), NoSQL (MongoDB, Redis)\n- DevOps: Docker, Kubernetes, CI/CD, AWS\n- Tools: Git, VS Code, Figma, Postman',
    color: '#a855f7'
  },
  {
    id: 'pie',
    name: 'Pie Chart',
    icon: '🥧',
    description: 'Show proportional data',
    placeholder: 'Describe the data distribution. Example:\n\nProgramming language popularity 2024:\n- JavaScript: 30%\n- Python: 25%\n- Java: 15%\n- TypeScript: 12%\n- C#: 8%\n- Others: 10%',
    color: '#e11d48'
  },
  {
    id: 'git',
    name: 'Git Graph',
    icon: '🌿',
    description: 'Show git branching and merging',
    placeholder: 'Describe the git workflow. Example:\n\nFeature development:\n1. Start on main branch with initial commit\n2. Create develop branch from main\n3. Create feature/login branch from develop\n4. Make 3 commits on feature branch\n5. Merge feature back to develop\n6. Create release branch from develop\n7. Merge release to main and tag v1.0',
    color: '#059669'
  }
];

export const getTypeById = (id) => diagramTypes.find(t => t.id === id);

export const sampleInputs = {
  class: "An online banking system with Account (accountNumber, balance, accountType), Customer (name, email, phone), Transaction (amount, date, type), and Loan (amount, interestRate, duration). A customer can have multiple accounts. Each account has transaction history. Customers can apply for loans.",
  
  sequence: "User authentication with JWT: The client sends a login request with email and password. The server validates the credentials against the database. If valid, the server generates a JWT access token and refresh token. The client stores tokens and uses the access token for subsequent API calls. When the access token expires, the client uses the refresh token to get a new access token.",
  
  er: "A university database: Students (id, name, email, enrollment_date), Courses (id, name, credits, department), Professors (id, name, email, department), Enrollments (student_id, course_id, grade, semester), Departments (id, name, head_professor_id). Each course is taught by one professor. Students can enroll in many courses. Each department has many professors and courses."
};