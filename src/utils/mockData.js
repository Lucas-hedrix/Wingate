export const mockUsers = {
  admin: {
    id: 'A001',
    name: 'Justine John',
    role: 'Admin',
    email: 'admin@wingate.edu',
    password: 'password123'
  },
  teacher: {
    id: 'T001',
    name: 'Lucas Gish',
    role: 'Teacher',
    email: 'lucas.gish@wingate.edu',
    classes: ['Grade 10 Science', 'Grade 11 Physics'],
    password: 'password123'
  },
  student: {
    id: 'S001',
    name: 'Chloe Eze',
    role: 'Student',
    grade: 'Grade 10',
    email: 'chloe.eze@student.wingate.edu',
    attendance: '95%',
    feeStatus: 'Paid',
    password: 'password123'
  },
  parent: {
    id: 'P001',
    name: 'David Eze',
    role: 'Parent',
    children: ['Chloe Eze'],
    email: 'david.eze@example.com',
    password: 'password123'
  }
};

export const mockStudents = [
  { id: 'S001', name: 'Chloe Eze', grade: 'Grade 10', attendance: '95%', feeStatus: 'Paid' },
  { id: 'S002', name: 'David Osei', grade: 'Grade 10', attendance: '88%', feeStatus: 'Pending' },
  { id: 'S003', name: 'Amina Bello', grade: 'Grade 11', attendance: '92%', feeStatus: 'Paid' },
  { id: 'S004', name: 'Samuel Okafor', grade: 'Grade 9', attendance: '98%', feeStatus: 'Paid' },
];

export const mockTeachers = [
  { id: 'T001', name: 'Lucas Gish', subject: 'Physics/Science', classes: 'Grade 10, 11' },
  { id: 'T002', name: 'Sarah Mensah', subject: 'Mathematics', classes: 'Grade 9, 10' },
  { id: 'T003', name: 'Emeka Uzo', subject: 'English', classes: 'Grade 10, 11, 12' },
];

export const mockClasses = [
  { id: 'C01', name: 'Grade 9 Alpha', capacity: 30, enrolled: 28, teacher: 'Sarah Mensah' },
  { id: 'C02', name: 'Grade 10 Science', capacity: 30, enrolled: 25, teacher: 'Lucas Gish' },
  { id: 'C03', name: 'Grade 11 Arts', capacity: 30, enrolled: 22, teacher: 'Emeka Uzo' },
];

export const mockResults = [
  { subject: 'Mathematics', ca: 35, exam: 55, total: 90, grade: 'A' },
  { subject: 'English', ca: 28, exam: 45, total: 73, grade: 'B' },
  { subject: 'Physics', ca: 30, exam: 58, total: 88, grade: 'A' },
  { subject: 'Chemistry', ca: 25, exam: 50, total: 75, grade: 'B' },
];

export const mockTimetable = [
  { day: 'Monday', time: '08:00 AM', subject: 'Mathematics', teacher: 'Sarah Mensah' },
  { day: 'Monday', time: '09:00 AM', subject: 'Physics', teacher: 'Lucas Gish' },
  { day: 'Tuesday', time: '10:00 AM', subject: 'English', teacher: 'Emeka Uzo' },
];
