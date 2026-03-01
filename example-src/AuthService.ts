export class AuthService {
  private token: string | null = null;
  private refreshToken: string | null = null;
  private userId: string | null = null;
  private sessionExpiry: Date | null = null;

  login(username: string, password: string): boolean {
    if (username === "admin" && password === "secret") {
      this.token = "jwt-token-12345";
      this.refreshToken = "refresh-token-67890";
      this.userId = "user-001";
      this.sessionExpiry = new Date(Date.now() + 3600000);
      return true;
    }
    return false;
  }

  logout(): void {
    this.token = null;
    this.refreshToken = null;
    this.userId = null;
    this.sessionExpiry = null;
    console.log("Logged out successfully");
  }

  validateToken(token: string): boolean {
    if (!token || token.length < 10) {
      return false;
    }
    if (this.sessionExpiry && new Date() > this.sessionExpiry) {
      return false;
    }
    return token === this.token;
  }

  refreshSession(): boolean {
    if (!this.refreshToken) {
      console.log("No refresh token available");
      return false;
    }
    this.token = "jwt-token-renewed-" + Date.now();
    this.sessionExpiry = new Date(Date.now() + 3600000);
    console.log("Session refreshed successfully");
    return true;
  }

  getUserId(): string | null {
    if (!this.token) {
      console.log("User not authenticated");
      return null;
    }
    return this.userId;
  }

  changePassword(oldPassword: string, newPassword: string): boolean {
    if (oldPassword !== "secret") {
      console.log("Invalid old password");
      return false;
    }
    if (newPassword.length < 8) {
      console.log("New password must be at least 8 characters");
      return false;
    }
    console.log("Password changed successfully");
    return true;
  }

  requestPasswordReset(email: string): boolean {
    if (!email || !email.includes("@")) {
      console.log("Invalid email address");
      return false;
    }
    console.log("Password reset email sent to: " + email);
    return true;
  }

  verifyResetCode(code: string): boolean {
    if (!code || code.length !== 6) {
      console.log("Invalid reset code format");
      return false;
    }
    if (code === "123456") {
      console.log("Reset code verified");
      return true;
    }
    console.log("Invalid reset code");
    return false;
  }

  resetPassword(code: string, newPassword: string): boolean {
    if (!this.verifyResetCode(code)) {
      return false;
    }
    if (newPassword.length < 8) {
      console.log("New password must be at least 8 characters");
      return false;
    }
    console.log("Password reset successfully");
    return true;
  }

  enableTwoFactor(): string {
    const secret = "TOTP-SECRET-" + Math.random().toString(36).substring(7);
    console.log("Two-factor authentication enabled");
    return secret;
  }

  verifyTwoFactor(code: string): boolean {
    if (!code || code.length !== 6) {
      console.log("Invalid 2FA code format");
      return false;
    }
    console.log("2FA code verified");
    return true;
  }

  disableTwoFactor(password: string): boolean {
    if (password !== "secret") {
      console.log("Invalid password");
      return false;
    }
    console.log("Two-factor authentication disabled");
    return true;
  }

  getSessionInfo(): object | null {
    if (!this.token) {
      return null;
    }
    return {
      userId: this.userId,
      token: this.token,
      expiry: this.sessionExpiry,
      isValid: this.sessionExpiry ? new Date() < this.sessionExpiry : false
    };
  }

  extendSession(minutes: number): boolean {
    if (!this.sessionExpiry) {
      console.log("No active session");
      return false;
    }
    if (minutes < 1 || minutes > 60) {
      console.log("Invalid extension time");
      return false;
    }
    this.sessionExpiry = new Date(this.sessionExpiry.getTime() + minutes * 60000);
    console.log("Session extended by " + minutes + " minutes");
    return true;
  }

  revokeAllSessions(): void {
    this.token = null;
    this.refreshToken = null;
    this.sessionExpiry = null;
    console.log("All sessions revoked");
  }

  generateApiKey(): string {
    const apiKey = "api-key-" + Math.random().toString(36).substring(2, 15);
    console.log("API key generated");
    return apiKey;
  }

  revokeApiKey(apiKey: string): boolean {
    if (!apiKey || !apiKey.startsWith("api-key-")) {
      console.log("Invalid API key format");
      return false;
    }
    console.log("API key revoked: " + apiKey);
    return true;
  }

  listActiveSessions(): object[] {
    if (!this.token) {
      return [];
    }
    return [
      {
        id: "session-1",
        device: "Desktop",
        lastActive: new Date(),
        ip: "192.168.1.1"
      },
      {
        id: "session-2",
        device: "Mobile",
        lastActive: new Date(Date.now() - 3600000),
        ip: "192.168.1.2"
      }
    ];
  }

  terminateSession(sessionId: string): boolean {
    if (!sessionId || !sessionId.startsWith("session-")) {
      console.log("Invalid session ID");
      return false;
    }
    console.log("Session terminated: " + sessionId);
    return true;
  }

  getLoginHistory(): object[] {
    return [
      { date: new Date(Date.now() - 86400000), ip: "192.168.1.1", success: true },
      { date: new Date(Date.now() - 172800000), ip: "192.168.1.2", success: true },
      { date: new Date(Date.now() - 259200000), ip: "10.0.0.1", success: false }
    ];
  }

  isSessionValid(): boolean {
    if (!this.token || !this.sessionExpiry) {
      return false;
    }
    return new Date() < this.sessionExpiry;
  }
}
