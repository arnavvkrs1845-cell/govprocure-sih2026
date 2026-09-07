import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

export const authController = {
  // POST /api/auth/register
  async register(req: Request, res: Response) {
    try {
      const { email, password, name, role } = req.body;
      
      if (!email || !password || !name) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      // Check if user exists
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ success: false, message: "Email already in use" });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      // Create user
      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          name,
          role: role || "STARTUP" // Use STARTUP by default
        }
      });

      // Hackathon shortcut: Create associated profile immediately with dummy data
      if (user.role === "STARTUP") {
        await prisma.startup.create({
          data: {
            userId: user.id,
            companyName: name,
            dpiitNumber: `DPIIT-${Math.floor(Math.random() * 10000)}`,
            description: "A very innovative startup",
            domain: "Technology",
            techStack: "React, Node.js",
            teamSize: 5,
            foundedYear: 2024
          }
        });
      }

      // Generate token
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

      res.status(201).json({
        success: true,
        message: "Registration successful",
        data: {
          user: { id: user.id, email: user.email, name: user.name, role: user.role },
          token
        }
      });
    } catch (error: any) {
      console.error("Register Error:", error);
      res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
  },

  // POST /api/auth/login
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          user: { id: user.id, email: user.email, name: user.name, role: user.role },
          token
        }
      });
    } catch (error: any) {
      console.error("Login Error:", error);
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
};

