# ARC - Activity Rep Counter

A collaborative fitness tracking app where groups of friends can share daily workout challenges with real-time rep counting via camera, goal tracking, and penalty-based accountability.

## Features

✅ **Real-time Rep Counter** - Uses computer vision to count pushups/pullups via webcam
✅ **Group Challenges** - Invite friends and set daily group goals
✅ **Progress Sharing** - Live updates showing how far each member is with their reps
✅ **Smart Penalties** - If someone misses the daily goal, they do half the missed reps the next day
✅ **Custom Reminders** - Set daily reminder times for your group
✅ **Leaderboards** - Track progress and celebrate achievements

## Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL
- **Computer Vision**: OpenCV + TensorFlow.js
- **Real-time**: WebSockets (Socket.io)
- **Deployment**: Docker + Docker Compose

## Project Structure

```
ARC/
├── frontend/              # React web application
├── backend/               # Node.js/Express API
├── ml-models/             # Computer vision models
├── database/              # Database schemas
├── docker-compose.yml     # Docker configuration
├── README.md              # This file
└── .gitignore            # Git ignore rules
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- Docker & Docker Compose
- PostgreSQL (or use Docker version)
- Webcam/Camera

### Quick Start with Docker

```bash
# Clone the repository
git clone https://github.com/jakubmartinka36-ctrl/ARC.git
cd ARC

# Start all services
docker-compose up
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Manual Setup

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm start
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Groups
- `POST /api/groups` - Create group
- `GET /api/groups/:id` - Get group details
- `POST /api/groups/:id/invite` - Invite friend
- `GET /api/groups/:id/members` - List members

### Tasks & Goals
- `POST /api/tasks` - Create daily task
- `GET /api/tasks/:groupId` - Get group tasks
- `PUT /api/tasks/:id` - Update task goal

### Rep Tracking
- `POST /api/reps/start` - Start rep counting session
- `POST /api/reps/log` - Log completed reps
- `GET /api/reps/daily/:userId` - Get daily rep count

### Reminders
- `POST /api/reminders` - Set reminder
- `GET /api/reminders` - Get user reminders
- `PUT /api/reminders/:id` - Update reminder time

## Computer Vision - Rep Counter

The ML model uses:
- **Pose Detection**: Detects body keypoints (shoulders, elbows, wrists, hips, knees)
- **Rep Counting**: Analyzes joint angles to count completed repetitions
- **Exercise Types**: Pushups, pullups, squats, sit-ups
- **Real-time**: Processes webcam feed at 30 FPS

### How It Works

1. Captures video from webcam
2. Detects body pose using TensorFlow.js + PoseNet
3. Analyzes joint angles to determine exercise state (up/down)
4. Counts transitions as completed reps
5. Sends count to backend API

## Database Schema

### Users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  username VARCHAR UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Groups
```sql
CREATE TABLE groups (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Group Members
```sql
CREATE TABLE group_members (
  id UUID PRIMARY KEY,
  group_id UUID REFERENCES groups(id),
  user_id UUID REFERENCES users(id),
  joined_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(group_id, user_id)
);
```

### Daily Tasks
```sql
CREATE TABLE daily_tasks (
  id UUID PRIMARY KEY,
  group_id UUID REFERENCES groups(id),
  exercise_type VARCHAR NOT NULL, -- 'pushups', 'pullups', 'squats', etc
  daily_goal INT NOT NULL,
  reminder_time TIME NOT NULL,
  created_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Rep Logs
```sql
CREATE TABLE rep_logs (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  task_id UUID REFERENCES daily_tasks(id),
  reps_completed INT NOT NULL,
  logged_at TIMESTAMP DEFAULT NOW(),
  date DATE DEFAULT CURRENT_DATE
);
```

### Penalties
```sql
CREATE TABLE penalties (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  task_id UUID REFERENCES daily_tasks(id),
  missed_reps INT NOT NULL,
  penalty_reps INT NOT NULL, -- 50% of missed_reps
  due_date DATE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Reminders
```sql
CREATE TABLE reminders (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  group_id UUID REFERENCES groups(id),
  reminder_time TIME NOT NULL,
  enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Development Roadmap

- [ ] Phase 1: User authentication & groups
- [ ] Phase 2: Basic rep counter (computer vision)
- [ ] Phase 3: Task tracking & daily logs
- [ ] Phase 4: Penalty system
- [ ] Phase 5: Reminders & notifications
- [ ] Phase 6: Leaderboards & achievements
- [ ] Phase 7: Mobile app (React Native)
- [ ] Phase 8: Social features (comments, encouragement)

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## License

MIT

## Support

For issues, questions, or suggestions, please open a GitHub issue.

---

**Let's build something great together!** 💪
