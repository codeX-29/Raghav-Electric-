// User Database Service - Simulates a real database with localStorage
class UserDatabase {
  constructor() {
    this.dbName = 'raghav_electric_users';
    this.adminDbName = 'raghav_electric_admin';
    this.sessionsDbName = 'raghav_electric_sessions';
    this.initializeDatabase();
  }

  // Initialize database with default admin user
  initializeDatabase() {
    if (!this.getAllUsers().length) {
      // Create default admin user
      this.createUser({
        id: 'admin-001',
        name: 'Admin User',
        email: 'admin@raghavelectric.com',
        phone: '+91-9876543210',
        password: this.hashPassword('raghav2024'),
        role: 'admin',
        createdAt: new Date().toISOString(),
        isActive: true,
        lastLogin: null
      });

      // Create demo customer user
      this.createUser({
        id: 'user-001',
        name: 'Demo Customer',
        email: 'demo@raghavelectric.com',
        phone: '+91-9876543211',
        password: this.hashPassword('demo123'),
        role: 'customer',
        createdAt: new Date().toISOString(),
        isActive: true,
        lastLogin: null
      });
    }
  }

  // Simple password hashing (for demo - use proper hashing in production)
  hashPassword(password) {
    return btoa(password + 'raghav_salt_2024');
  }

  // Verify password
  verifyPassword(password, hashedPassword) {
    return this.hashPassword(password) === hashedPassword;
  }

  // Generate unique user ID
  generateUserId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `user-${timestamp}-${random}`;
  }

  // Create new user
  createUser(userData) {
    try {
      const users = this.getAllUsers();
      
      // Check if email already exists
      if (users.find(user => user.email === userData.email)) {
        throw new Error('Email already exists');
      }

      // Create user object
      const newUser = {
        id: userData.id || this.generateUserId(),
        name: userData.name,
        email: userData.email.toLowerCase(),
        phone: userData.phone || '',
        password: typeof userData.password === 'string' && !userData.password.startsWith('btoa') 
          ? this.hashPassword(userData.password) 
          : userData.password,
        role: userData.role || 'customer',
        createdAt: userData.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: userData.isActive !== undefined ? userData.isActive : true,
        lastLogin: userData.lastLogin || null,
        loginAttempts: 0,
        lockedUntil: null
      };

      // Validate required fields
      if (!newUser.name || !newUser.email || !newUser.password) {
        throw new Error('Name, email, and password are required');
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(newUser.email)) {
        throw new Error('Invalid email format');
      }

      // Add user to database
      users.push(newUser);
      localStorage.setItem(this.dbName, JSON.stringify(users));

      // Return user without password
      const { password, ...userWithoutPassword } = newUser;
      return {
        success: true,
        user: userWithoutPassword,
        message: 'User created successfully'
      };

    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to create user'
      };
    }
  }

  // Authenticate user
  authenticateUser(email, password) {
    try {
      const users = this.getAllUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (!user) {
        return {
          success: false,
          error: 'Invalid email or password',
          message: 'Authentication failed'
        };
      }

      // Check if account is locked
      if (user.lockedUntil && new Date() < new Date(user.lockedUntil)) {
        return {
          success: false,
          error: 'Account temporarily locked due to multiple failed attempts',
          message: 'Account locked'
        };
      }

      // Check if account is active
      if (!user.isActive) {
        return {
          success: false,
          error: 'Account is deactivated',
          message: 'Account inactive'
        };
      }

      // Verify password
      if (!this.verifyPassword(password, user.password)) {
        // Increment login attempts
        user.loginAttempts = (user.loginAttempts || 0) + 1;
        
        // Lock account after 5 failed attempts
        if (user.loginAttempts >= 5) {
          user.lockedUntil = new Date(Date.now() + 30 * 60 * 1000).toISOString(); // 30 minutes
        }

        this.updateUser(user.id, user);
        
        return {
          success: false,
          error: 'Invalid email or password',
          message: 'Authentication failed'
        };
      }

      // Successful login - reset attempts and update last login
      user.loginAttempts = 0;
      user.lockedUntil = null;
      user.lastLogin = new Date().toISOString();
      this.updateUser(user.id, user);

      // Create session
      const session = this.createSession(user);

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      return {
        success: true,
        user: userWithoutPassword,
        session: session,
        message: 'Login successful'
      };

    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Authentication error'
      };
    }
  }

  // Create user session
  createSession(user) {
    const sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const session = {
      id: sessionId,
      userId: user.id,
      email: user.email,
      role: user.role,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
      isActive: true
    };

    // Store session
    const sessions = this.getAllSessions();
    sessions.push(session);
    localStorage.setItem(this.sessionsDbName, JSON.stringify(sessions));

    return session;
  }

  // Get all users
  getAllUsers() {
    const users = localStorage.getItem(this.dbName);
    return users ? JSON.parse(users) : [];
  }

  // Get all sessions
  getAllSessions() {
    const sessions = localStorage.getItem(this.sessionsDbName);
    return sessions ? JSON.parse(sessions) : [];
  }

  // Get user by ID
  getUserById(userId) {
    const users = this.getAllUsers();
    const user = users.find(u => u.id === userId);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }

  // Get user by email
  getUserByEmail(email) {
    const users = this.getAllUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }

  // Update user
  updateUser(userId, updateData) {
    try {
      const users = this.getAllUsers();
      const userIndex = users.findIndex(u => u.id === userId);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      // Update user data
      users[userIndex] = {
        ...users[userIndex],
        ...updateData,
        updatedAt: new Date().toISOString()
      };

      localStorage.setItem(this.dbName, JSON.stringify(users));
      
      const { password, ...userWithoutPassword } = users[userIndex];
      return {
        success: true,
        user: userWithoutPassword,
        message: 'User updated successfully'
      };

    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to update user'
      };
    }
  }

  // Delete user
  deleteUser(userId) {
    try {
      const users = this.getAllUsers();
      const userIndex = users.findIndex(u => u.id === userId);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      users.splice(userIndex, 1);
      localStorage.setItem(this.dbName, JSON.stringify(users));

      return {
        success: true,
        message: 'User deleted successfully'
      };

    } catch (error) {
      return {
        success: false,
        error: error.message,
        message: 'Failed to delete user'
      };
    }
  }

  // Validate session
  validateSession(sessionId) {
    const sessions = this.getAllSessions();
    const session = sessions.find(s => s.id === sessionId && s.isActive);

    if (!session) {
      return { valid: false, error: 'Session not found' };
    }

    // Check if session expired
    if (new Date() > new Date(session.expiresAt)) {
      this.invalidateSession(sessionId);
      return { valid: false, error: 'Session expired' };
    }

    return { valid: true, session };
  }

  // Invalidate session
  invalidateSession(sessionId) {
    const sessions = this.getAllSessions();
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);

    if (sessionIndex !== -1) {
      sessions[sessionIndex].isActive = false;
      localStorage.setItem(this.sessionsDbName, JSON.stringify(sessions));
    }
  }

  // Get database statistics
  getStats() {
    const users = this.getAllUsers();
    const sessions = this.getAllSessions();
    const activeSessions = sessions.filter(s => s.isActive && new Date() < new Date(s.expiresAt));

    return {
      totalUsers: users.length,
      activeUsers: users.filter(u => u.isActive).length,
      adminUsers: users.filter(u => u.role === 'admin').length,
      customerUsers: users.filter(u => u.role === 'customer').length,
      totalSessions: sessions.length,
      activeSessions: activeSessions.length,
      lastUserCreated: users.length > 0 ? users[users.length - 1].createdAt : null
    };
  }

  // Clear all data (for testing)
  clearDatabase() {
    localStorage.removeItem(this.dbName);
    localStorage.removeItem(this.sessionsDbName);
    this.initializeDatabase();
  }
}

// Export singleton instance
const userDatabase = new UserDatabase();
export default userDatabase;
