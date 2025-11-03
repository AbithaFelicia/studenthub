const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Resource = require('./models/Resource');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Resource.deleteMany();
    console.log('Cleared existing data');

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@studenthub.com',
      password: 'admin123',
      role: 'Admin',
    });
    console.log('Admin user created');

    // Create Student Users
    const student1 = await User.create({
      name: 'John Doe',
      email: 'john@studenthub.com',
      password: 'student123',
      role: 'Student',
    });

    const student2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@studenthub.com',
      password: 'student123',
      role: 'Student',
    });
    console.log('Student users created');

    // Create Sample Resources
    const resources = [
      {
        title: 'Introduction to Data Structures',
        subject: 'Computer Science',
        type: 'Notes',
        description: 'Comprehensive notes covering arrays, linked lists, stacks, and queues with examples and implementations.',
        fileUrl: 'https://example.com/data-structures-notes.pdf',
        uploadedBy: admin._id,
        uploaderName: admin.name,
      },
      {
        title: 'Calculus Assignment 1',
        subject: 'Mathematics',
        type: 'Assignment',
        description: 'Assignment covering limits, derivatives, and integration problems. Due date: End of month.',
        fileUrl: 'https://example.com/calculus-assignment.pdf',
        uploadedBy: admin._id,
        uploaderName: admin.name,
      },
      {
        title: 'Physics Mid-Term Question Paper',
        subject: 'Physics',
        type: 'Question Paper',
        description: 'Previous year mid-term examination question paper with solutions for mechanics and thermodynamics.',
        fileUrl: 'https://example.com/physics-midterm.pdf',
        uploadedBy: admin._id,
        uploaderName: admin.name,
      },
      {
        title: 'Database Management Systems Book',
        subject: 'Computer Science',
        type: 'Book',
        description: 'Complete textbook on DBMS covering SQL, normalization, transactions, and database design principles.',
        fileUrl: 'https://example.com/dbms-book.pdf',
        uploadedBy: admin._id,
        uploaderName: admin.name,
      },
      {
        title: 'Organic Chemistry Lab Manual',
        subject: 'Chemistry',
        type: 'Notes',
        description: 'Laboratory manual with detailed procedures for organic chemistry experiments and safety guidelines.',
        fileUrl: 'https://example.com/chemistry-lab.pdf',
        uploadedBy: admin._id,
        uploaderName: admin.name,
      },
    ];

    await Resource.insertMany(resources);
    console.log('Sample resources created');

    console.log('\n=== Seed Data Summary ===');
    console.log('Admin User:');
    console.log('  Email: admin@studenthub.com');
    console.log('  Password: admin123');
    console.log('\nStudent Users:');
    console.log('  Email: john@studenthub.com');
    console.log('  Password: student123');
    console.log('  Email: jane@studenthub.com');
    console.log('  Password: student123');
    console.log('\nTotal Resources: 5');
    console.log('========================\n');

    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
