const mongoose = require('mongoose');
const Quiz    = require('./models/Quiz');
const Question = require('./models/Question');
const User    = require('./models/User');
const Member  = require('./models/Member');
const Result  = require('./models/Result');

const seedData = async () => {
  try {
    console.log('🌱 Seeding Virtual Database...');

    // Clear existing
    await Promise.all([
      Quiz.deleteMany(),
      Question.deleteMany(),
      User.deleteMany(),
      Member.deleteMany(),
      Result.deleteMany()
    ]);

    // ── 1. Admin & student users ───────────────────────────────────────
    const [adminUser, student1, student2, student3] = await User.create([
      { name: 'CSSC Admin',  email: 'admin@cssc.com',  password: 'hashed_admin_pw',  role: 'admin',   department: 'Admin' },
      { name: 'Ganesh B.',   email: 'ganesh@cssc.com', password: 'hashed_pw',        role: 'student', department: 'CSE'   },
      { name: 'Priya S.',    email: 'priya@cssc.com',  password: 'hashed_pw',        role: 'student', department: 'IT'    },
      { name: 'Arjun K.',   email: 'arjun@cssc.com',  password: 'hashed_pw',        role: 'student', department: 'ECE'   }
    ]);
    console.log('✅ Users created.');

    // ── 2. Club Members ────────────────────────────────────────────────
    await Member.create([
      { name: 'Ganesh B.',    department: 'CSE', year: '3rd Year', interest: 'Ethical Hacking',     status: 'Active'  },
      { name: 'Priya S.',     department: 'IT',  year: '2nd Year', interest: 'Network Security',    status: 'Active'  },
      { name: 'Arjun K.',     department: 'ECE', year: '2nd Year', interest: 'Malware Analysis',    status: 'Active'  },
      { name: 'Sneha R.',     department: 'CSE', year: '1st Year', interest: 'Cryptography',        status: 'Pending' },
      { name: 'Mohamed A.',   department: 'IT',  year: '3rd Year', interest: 'Penetration Testing', status: 'Active'  },
      { name: 'Kavitha M.',   department: 'CSE', year: '4th Year', interest: 'Digital Forensics',   status: 'Active'  },
      { name: 'Rajan P.',     department: 'MCA', year: '1st Year', interest: 'Web Security',        status: 'Pending' },
      { name: 'Divya N.',     department: 'IT',  year: '2nd Year', interest: 'Cloud Security',      status: 'Active'  }
    ]);
    console.log('✅ Members created.');

    // ── 3. Quizzes ─────────────────────────────────────────────────────
        const [q1, q2, q3] = await Quiz.create([
      { title: 'Cyber Awareness Fundamentals', category: 'cybersec', durationMinutes: 10, status: 'active', description: 'Basic cyber awareness scenarios and fundamental security principles.' },
      { title: 'Networking & Security Core',   category: 'network',  durationMinutes: 8,  status: 'active', description: 'Core networking concepts and intermediate security controls.' },
      { title: 'Advanced Security & Systems',  category: 'advanced', durationMinutes: 7,  status: 'active', description: 'Advanced cybersecurity, structures, logic, and penetration concepts.' }
    ]);
    console.log('✅ Quizzes created.');

    // ── 4. Questions ───────────────────────────────────────────────────
        const cyberQs = [
      {
            questionText: 'You receive a message: \'Your bank account will be blocked in 10 minutes. Click here to verify.\' What should you do?',
            options: [
                  'Click quickly to verify',
                  'Ignore and report it',
                  'Share your OTP',
                  'Forward to friends'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'You find a USB drive in the college parking lot. What is the safest action?',
            options: [
                  'Plug it into your laptop',
                  'Give it to the IT department',
                  'Scan then open it',
                  'Use it in the lab PC'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'A website URL looks like: www.paytm-secure-login.xyz — What does this indicate?',
            options: [
                  'Official backup server',
                  'Temporary server',
                  'Suspicious / phishing domain',
                  'Fast login portal'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'You get an OTP on your phone without requesting it. What does this likely mean?',
            options: [
                  'Auto refresh issue',
                  'Someone is attempting to log into your account',
                  'Network delay',
                  'SIM error'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which action is safest when connected to public WiFi?',
            options: [
                  'Do your bank login',
                  'Use only HTTPS websites',
                  'Disable your firewall',
                  'Share your hotspot'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'You see a QR code in college offering a \'Free Gift\'. What should you do?',
            options: [
                  'Scan immediately for reward',
                  'Ignore and verify the source first',
                  'Scan with any app',
                  'Share it with friends'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'A friend urgently asks you to share your password for a submission. What do you do?',
            options: [
                  'Share it once',
                  'Share it temporarily',
                  'Refuse politely',
                  'Share OTP instead'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which of the following is a strong password?',
            options: [
                  'ganesh@123',
                  'P@ssword',
                  'T!m3#S3cur3_2026',
                  'admin@123'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which is a clear sign of a phishing email?',
            options: [
                  'Urgent action required — act now!',
                  'Contains a known company logo',
                  'Proper email format',
                  'Personalised greeting'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'What is the safest method to store your passwords?',
            options: [
                  'Browser autofill',
                  'Write them in a notebook',
                  'Use a Password Manager app',
                  'Save in email drafts'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'What does HTTPS mainly ensure in a web connection?',
            options: [
                  'Faster page loading',
                  'Encrypted communication',
                  'No hacking is possible',
                  'Ownership is verified'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'A job offer email asks you to pay a fee to confirm the position. This is most likely:',
            options: [
                  'A registration fee',
                  'An internship fee',
                  'A scam attempt',
                  'An HR verification process'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which action most improves your account security?',
            options: [
                  'Reuse passwords across sites',
                  'Use simple passwords',
                  'Enable Multi-Factor Authentication (MFA)',
                  'Share login with trusted friends'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'A popup says: \'Your phone has viruses! Click to clean.\' What should you do?',
            options: [
                  'Click the button immediately',
                  'Ignore the popup',
                  'Install the suggested app',
                  'Restart the phone only'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which represents the safest login option?',
            options: [
                  'An HTTP site',
                  'An unknown domain site',
                  'The official HTTPS site',
                  'Shared credentials on HTTP'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which protocol is connection-oriented and guarantees delivery?',
            options: [
                  'UDP',
                  'TCP',
                  'FTP',
                  'DNS'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which port is used by HTTPS?',
            options: [
                  '21',
                  '22',
                  '80',
                  '443'
            ],
            correctAnswerIndex: 3
      },
      {
            questionText: 'What does DNS primarily do?',
            options: [
                  'Encrypts data in transit',
                  'Converts domain names to IP addresses',
                  'Blocks malware',
                  'Scans for open ports'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which of the following is a private IP address?',
            options: [
                  '8.8.8.8',
                  '192.168.0.5',
                  '1.1.1.1',
                  '54.23.12.1'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'What does a firewall mainly do?',
            options: [
                  'Speed up internet',
                  'Block unauthorized network access',
                  'Store passwords securely',
                  'Encrypt all files'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which tool is used for network scanning and port discovery?',
            options: [
                  'Excel',
                  'Nmap',
                  'VLC',
                  'Paint'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which attack rapidly tries many different passwords against an account?',
            options: [
                  'Phishing',
                  'Brute Force',
                  'XSS',
                  'DoS'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which attack floods a server with traffic to make it unavailable?',
            options: [
                  'SQL Injection',
                  'DoS (Denial of Service)',
                  'CSRF',
                  'Clickjacking'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'If user input is directly run as a script in the browser, the attack is called:',
            options: [
                  'SQL Injection',
                  'XSS (Cross-Site Scripting)',
                  'Phishing',
                  'Brute Force'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'A user logs in from India and 2 minutes later from the USA. This is flagged as:',
            options: [
                  'Network lag',
                  'Impossible travel / account compromise',
                  'A server error',
                  'A VPN issue'
            ],
            correctAnswerIndex: 1
      }
];

    const networkQs = [
      {
            questionText: 'Which protocol ensures reliable, connection-oriented data transfer?',
            options: [
                  'UDP',
                  'TCP',
                  'ARP',
                  'ICMP'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which OSI layer is responsible for encryption and data formatting?',
            options: [
                  'Network',
                  'Transport',
                  'Presentation',
                  'Data Link'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which command is used to scan open ports on a system?',
            options: [
                  'ping',
                  'netstat',
                  'nmap',
                  'ipconfig'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'DNS failure primarily affects which service first?',
            options: [
                  'Email via IP',
                  'Website access via domain name',
                  'FTP transfers',
                  'SSH connections'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'What is the correct binary representation of 192.168.1.1?',
            options: [
                  '11000000.10101000.00000001.00000001',
                  '11000000.10101000.00000001.00000010',
                  '11000001.10101000.00000001.00000001',
                  '11000000.10101000.00000010.00000001'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'Which port does DNS use by default?',
            options: [
                  '21',
                  '25',
                  '53',
                  '110'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Many SYN packets sent with no ACK response is characteristic of which attack?',
            options: [
                  'MITM',
                  'SYN Flood',
                  'SQL Injection',
                  'ARP Poisoning'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which protocol dynamically assigns IP addresses to devices on a network?',
            options: [
                  'DNS',
                  'DHCP',
                  'SMTP',
                  'FTP'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which tool is primarily used for packet capture and network analysis?',
            options: [
                  'Nmap',
                  'Wireshark',
                  'Burp Suite',
                  'Metasploit'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'What does ARP (Address Resolution Protocol) primarily do?',
            options: [
                  'Encrypts data',
                  'Maps IP addresses to MAC addresses',
                  'Resolves domain names',
                  'Blocks threats'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'What does HTTP status code 401 mean?',
            options: [
                  'OK',
                  'Redirect',
                  'Unauthorized',
                  'Not Found'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which algorithm is commonly used for secure password hashing?',
            options: [
                  'AES',
                  'RSA',
                  'SHA-256',
                  'FTP'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'What subnet mask supports exactly 254 usable hosts on a network?',
            options: [
                  '255.255.255.0',
                  '255.255.0.0',
                  '255.255.255.128',
                  '255.0.0.0'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'Which network device decides the best path for forwarding data packets?',
            options: [
                  'Hub',
                  'Switch',
                  'Router',
                  'Firewall'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which attack type intercepts communication between two parties secretly?',
            options: [
                  'Phishing',
                  'Brute Force',
                  'Man-in-the-Middle (MITM)',
                  'DoS'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which protocol provides secure and encrypted web browsing?',
            options: [
                  'HTTP',
                  'FTP',
                  'HTTPS',
                  'SMTP'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which Windows command displays the current IP configuration?',
            options: [
                  'ifconfig',
                  'ipconfig',
                  'netstat',
                  'ping'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which device operates at the Data Link layer and forwards frames by MAC address?',
            options: [
                  'Router',
                  'Switch',
                  'Firewall',
                  'Gateway'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Creating a fake website to steal user credentials is known as:',
            options: [
                  'DoS',
                  'MITM',
                  'Phishing',
                  'SQL Injection'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which port does HTTP use by default?',
            options: [
                  '21',
                  '25',
                  '80',
                  '443'
            ],
            correctAnswerIndex: 2
      }
];

    const ethicalQs = [
      {
            questionText: 'Which data structure is most efficient for a firewall to look up blocked IP addresses?',
            options: [
                  'Array',
                  'Stack',
                  'Hash Set',
                  'Queue'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'A server receives many SYN requests but never receives ACK responses. This is a:',
            options: [
                  'MITM attack',
                  'SYN Flood attack',
                  'DNS Poisoning attack',
                  'Phishing attack'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'What is the output of C++ expression: a+++ a++ when int a = 5?',
            options: [
                  '6',
                  '7',
                  'Undefined Behaviour',
                  '5'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which search algorithm performs best on a sorted array?',
            options: [
                  'Linear Search',
                  'Bubble Sort',
                  'Binary Search',
                  'DFS'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'User input is directly concatenated into a SQL query without sanitization. The vulnerability is:',
            options: [
                  'XSS',
                  'SQL Injection',
                  'DoS',
                  'CSRF'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which security principle does process isolation primarily improve?',
            options: [
                  'Speed',
                  'Security',
                  'Storage efficiency',
                  'UI responsiveness'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which OSI layer is responsible for routing packets across different networks?',
            options: [
                  'Transport',
                  'Network',
                  'Physical',
                  'Session'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which data structure provides the best average-case O(1) lookup time?',
            options: [
                  'Linked List',
                  'Hash Table',
                  'Stack',
                  'Queue'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Port 3306 is typically associated with which database service?',
            options: [
                  'SSH',
                  'HTTP',
                  'MySQL',
                  'FTP'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'For IP address 10.0.0.5 with a /8 prefix, what is the network address?',
            options: [
                  '10.0.0.0',
                  '10.1.0.0',
                  '10.0.1.0',
                  '0.0.0.0'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'Which C function should replace gets() to prevent buffer overflow?',
            options: [
                  'gets()',
                  'scanf()',
                  'fgets()',
                  'strcpy()'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'The MD5 hash 098f6bcd4621d373cade4e83262 is the hash of which string?',
            options: [
                  'test',
                  'admin',
                  'root',
                  'pass'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'Which algorithm finds the shortest weighted path in a graph?',
            options: [
                  'BFS',
                  'DFS',
                  'Dijkstra's Algorithm',
                  'Stack traversal'
            ],
            correctAnswerIndex: 2
      },
      {
            questionText: 'Which attack secretly intercepts and possibly alters communication between two parties?',
            options: [
                  'Man-in-the-Middle (MITM)',
                  'Phishing',
                  'DoS',
                  'XSS'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'Using stolen credentials (same password) across many accounts at scale is called:',
            options: [
                  'Brute Force',
                  'Credential Stuffing',
                  'MITM',
                  'IP Spoofing'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which technique prevents deadlocks in operating systems?',
            options: [
                  'Circular wait removal',
                  'Adding more RAM',
                  'Using a faster CPU',
                  'Adding more cache'
            ],
            correctAnswerIndex: 0
      },
      {
            questionText: 'A Stack data structure follows which ordering principle?',
            options: [
                  'FIFO',
                  'LIFO',
                  'Random access',
                  'Priority-based'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which tool is used for deep network packet capture and analysis?',
            options: [
                  'Nmap',
                  'Wireshark',
                  'Netcat',
                  'Ping'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'To handle 1 million requests per second reliably, the best architecture is:',
            options: [
                  'Single powerful server',
                  'Distributed system',
                  'Manual processing',
                  'Offline batch processing'
            ],
            correctAnswerIndex: 1
      },
      {
            questionText: 'Which combination improves BOTH performance and security of a web application?',
            options: [
                  'Caching + Rate Limiting',
                  'Firewall only',
                  'Encryption only',
                  'Antivirus only'
            ],
            correctAnswerIndex: 0
      }
];

    for (const q of cyberQs) await Question.create({ ...q, quizId: q1._id });
    for (const q of networkQs) await Question.create({ ...q, quizId: q2._id });
    for (const q of ethicalQs) await Question.create({ ...q, quizId: q3._id });
    console.log('✅ Questions created.');

    // ── 5. Sample Results (pre-seeded so admin sees real data) ─────────
    const now = new Date();
    const day1 = new Date(now); day1.setDate(day1.getDate() - 1);
    const day2 = new Date(now); day2.setDate(day2.getDate() - 2);

    await Result.create([
      { userId: student1._id, quizId: q1._id, score: 9,  totalQuestions: 10, timeTaken: 360, violations: 0, autoSubmitted: false, createdAt: now   },
      { userId: student2._id, quizId: q2._id, score: 6,  totalQuestions: 8,  timeTaken: 300, violations: 3, autoSubmitted: true,  createdAt: now   },
      { userId: student3._id, quizId: q3._id, score: 8,  totalQuestions: 10, timeTaken: 480, violations: 1, autoSubmitted: false, createdAt: day1  },
      { userId: student1._id, quizId: q2._id, score: 7,  totalQuestions: 8,  timeTaken: 240, violations: 0, autoSubmitted: false, createdAt: day1  },
      { userId: student2._id, quizId: q3._id, score: 5,  totalQuestions: 10, timeTaken: 520, violations: 2, autoSubmitted: false, createdAt: day2  },
      { userId: student3._id, quizId: q1._id, score: 10, totalQuestions: 10, timeTaken: 400, violations: 0, autoSubmitted: false, createdAt: day2  }
    ]);
    console.log('✅ Sample results created.');

    console.log('🎉 Virtual Database seeding complete!');
  } catch (err) {
    console.error('❌ Seeding Error:', err.message);
    throw err;
  }
};

module.exports = { seedData };
