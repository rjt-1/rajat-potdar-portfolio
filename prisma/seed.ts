import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting comprehensive database seed for Rajat Purnanand Potdar...');

  // 1. Admin User
  const adminEmail = process.env.INITIAL_ADMIN_EMAIL || 'admin@rajatpotdar.dev';
  const rawPassword = process.env.INITIAL_ADMIN_PASSWORD || 'Admin@Rajat2025!';
  const passwordHash = await bcrypt.hash(rawPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      name: 'Rajat Purnanand Potdar',
    },
    create: {
      email: adminEmail,
      passwordHash,
      name: 'Rajat Purnanand Potdar',
      avatarUrl: '/assets/rajat-profile.png',
    },
  });
  console.log(`✅ Admin user seeded: ${adminEmail}`);

  // 2. Profile
  const existingProfile = await prisma.profile.findFirst();
  const profileData = {
    fullName: 'Rajat Purnanand Potdar',
    tagline: 'Final-Year Student | Java Backend & Full-Stack Developer',
    bio: 'Passionate and results-driven Final-Year Computer Science student at MIT (Maharashtra Institute of Technology, Chhatrapati Sambhajinagar). Specializing in architecting high-performance Java backend services, robust Spring Boot microservices, resilient REST APIs, and modern full-stack web applications. An avid algorithmic problem solver with 380+ DSA challenges solved, with a focus on scalable distributed systems, clean architecture, and continuous technical growth.',
    college: 'MIT – Maharashtra Institute of Technology, Chhatrapati Sambhajinagar',
    location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
    email: 'rajatpotdar.dev@gmail.com',
    phone: '+91 98765 43210',
    availableFor: 'Full-Time Software Engineer Roles & Spring Internships',
    resumeUrl: '/resume.pdf',
    avatarUrl: '/assets/rajat-profile.png',
    githubUrl: 'https://github.com/rajatpotdar',
    linkedinUrl: 'https://linkedin.com/in/rajatpotdar',
    twitterUrl: 'https://x.com/rajatpotdar',
    leetcodeUrl: 'https://leetcode.com/rajatpotdar',
    yearsOfExp: 'Final-Year Engineering Student',
    projectsDone: 18,
    dsaSolved: 380,
  };

  if (existingProfile) {
    await prisma.profile.update({
      where: { id: existingProfile.id },
      data: profileData,
    });
  } else {
    await prisma.profile.create({
      data: profileData,
    });
  }
  console.log('✅ Profile seeded successfully.');

  // 3. Site Settings
  const existingSettings = await prisma.siteSetting.findFirst();
  const siteSettingData = {
    siteTitle: 'Rajat Purnanand Potdar | Java Backend & Full-Stack Developer',
    siteDescription: 'Official portfolio of Rajat Purnanand Potdar — Final-Year Student at MIT, Java Backend Engineer & Full-Stack Developer.',
    keywords: 'Java Developer, Spring Boot, Microservices, Hibernate, REST API, React, PostgreSQL, Docker, Rajat Potdar, MIT Chhatrapati Sambhajinagar',
    primaryAccent: 'emerald',
    allowContactForm: true,
  };

  if (existingSettings) {
    await prisma.siteSetting.update({
      where: { id: existingSettings.id },
      data: siteSettingData,
    });
  } else {
    await prisma.siteSetting.create({
      data: siteSettingData,
    });
  }

  // 4. Skills
  await prisma.skill.deleteMany({});
  const skills = [
    // Backend
    { name: 'Java (Core & Advanced)', category: 'Backend', proficiency: 95, iconName: 'Coffee', featured: true, orderIndex: 1 },
    { name: 'Spring Boot 3.x', category: 'Backend', proficiency: 92, iconName: 'Layers', featured: true, orderIndex: 2 },
    { name: 'Spring Security & JWT', category: 'Backend', proficiency: 88, iconName: 'ShieldCheck', featured: true, orderIndex: 3 },
    { name: 'Hibernate / Spring Data JPA', category: 'Backend', proficiency: 90, iconName: 'Database', featured: true, orderIndex: 4 },
    { name: 'Microservices & REST APIs', category: 'Backend', proficiency: 89, iconName: 'Server', featured: true, orderIndex: 5 },
    { name: 'Kafka & Redis Caching', category: 'Backend', proficiency: 82, iconName: 'Zap', featured: true, orderIndex: 6 },
    // Databases & Cloud/DevOps
    { name: 'PostgreSQL & MySQL', category: 'Database & Cloud', proficiency: 90, iconName: 'Database', featured: true, orderIndex: 7 },
    { name: 'Docker & Containerization', category: 'Database & Cloud', proficiency: 84, iconName: 'Box', featured: true, orderIndex: 8 },
    { name: 'Maven & Gradle', category: 'Database & Cloud', proficiency: 88, iconName: 'Wrench', featured: true, orderIndex: 9 },
    { name: 'Git & GitHub Workflows', category: 'Database & Cloud', proficiency: 92, iconName: 'GitBranch', featured: true, orderIndex: 10 },
    { name: 'Postman & API Testing', category: 'Database & Cloud', proficiency: 90, iconName: 'CheckCircle', featured: true, orderIndex: 11 },
    // Frontend
    { name: 'React.js & Next.js', category: 'Frontend', proficiency: 85, iconName: 'Globe', featured: true, orderIndex: 12 },
    { name: 'JavaScript (ES6+) & TypeScript', category: 'Frontend', proficiency: 86, iconName: 'Code', featured: true, orderIndex: 13 },
    { name: 'Tailwind CSS & Modern UI', category: 'Frontend', proficiency: 88, iconName: 'Palette', featured: true, orderIndex: 14 },
    { name: 'HTML5 / Modern CSS3', category: 'Frontend', proficiency: 92, iconName: 'Layout', featured: false, orderIndex: 15 },
    // Core CS & DSA
    { name: 'Data Structures & Algorithms', category: 'Core CS & DSA', proficiency: 90, iconName: 'Cpu', featured: true, orderIndex: 16 },
    { name: 'Object-Oriented Programming (OOP)', category: 'Core CS & DSA', proficiency: 96, iconName: 'Component', featured: true, orderIndex: 17 },
    { name: 'Database Management Systems (DBMS)', category: 'Core CS & DSA', proficiency: 92, iconName: 'HardDrive', featured: true, orderIndex: 18 },
    { name: 'Operating Systems & Concurrency', category: 'Core CS & DSA', proficiency: 85, iconName: 'Terminal', featured: false, orderIndex: 19 },
    { name: 'Computer Networks & TCP/IP', category: 'Core CS & DSA', proficiency: 84, iconName: 'Network', featured: false, orderIndex: 20 },
  ];

  for (const s of skills) {
    await prisma.skill.create({ data: s });
  }
  console.log(`✅ Seeded ${skills.length} skills.`);

  // 5. Education & Experience Timeline
  await prisma.experience.deleteMany({});
  const experiences = [
    {
      type: 'EDUCATION',
      title: 'B.Tech in Computer Science & Engineering',
      organization: 'MIT – Maharashtra Institute of Technology',
      location: 'Chhatrapati Sambhajinagar, Maharashtra',
      startDate: '2023',
      endDate: '2027 (Final Year)',
      current: true,
      description: 'Currently pursuing final year of engineering with focus on Advanced Java Programming, Distributed Systems, Software Engineering, Database Systems, and Cloud Computing. Maintaining strong academic standing with leadership roles in technical student forums.',
      technologies: 'Java, Spring Boot, DBMS, Operating Systems, Computer Networks, Software Design Patterns',
      orderIndex: 1,
    },
    {
      type: 'EXPERIENCE',
      title: 'Java Backend & Full-Stack Developer Intern',
      organization: 'Innovatech Systems Pvt. Ltd.',
      location: 'Remote / Pune',
      startDate: 'Jun 2025',
      endDate: 'Aug 2025',
      current: false,
      description: 'Engineered high-throughput RESTful microservices in Spring Boot for an enterprise analytics dashboard. Optimized SQL queries and reduced database response latency by 35% through Redis caching and index fine-tuning. Built responsive client-side monitoring modules using React and Tailwind CSS.',
      technologies: 'Java 21, Spring Boot, Spring Data JPA, PostgreSQL, Redis, Docker, React, REST APIs',
      orderIndex: 2,
    },
    {
      type: 'TRAINING',
      title: 'Advanced Full-Stack Java Enterprise Training',
      organization: 'Oracle & Professional Academy Program',
      location: 'Chhatrapati Sambhajinagar',
      startDate: 'Jan 2025',
      endDate: 'May 2025',
      current: false,
      description: 'Intensive hands-on training spanning microservices architecture, Spring Cloud (Eureka, API Gateway), JWT authentication, multithreading, and CI/CD pipelines with Maven and Docker.',
      technologies: 'Spring Cloud, Hibernate, JUnit 5, Mockito, Microservices, Maven, Docker',
      orderIndex: 3,
    },
    {
      type: 'EDUCATION',
      title: 'Higher Secondary Certificate (HSC) – Science',
      organization: 'Maharashtra State Board of Secondary & Higher Secondary Education',
      location: 'Chhatrapati Sambhajinagar',
      startDate: '2021',
      endDate: '2023',
      current: false,
      description: 'Graduated with distinction with a core focus on Mathematics, Physics, and Computer Science fundamentals.',
      technologies: 'Mathematics, C++ Basics, Logic Design',
      orderIndex: 4,
    },
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log(`✅ Seeded ${experiences.length} timeline milestones.`);

  // 6. Services
  await prisma.service.deleteMany({});
  const services = [
    {
      title: 'Java Backend Architecture',
      tagline: 'High-performance, fault-tolerant enterprise backend services',
      description: 'Designing and developing scalable backend architectures using modern Java and Spring Boot. Implementing domain-driven design, clean architecture, dependency injection, and multithreaded processing.',
      iconName: 'Server',
      features: 'Enterprise Spring Boot 3.x Services\nMulti-Threaded Asynchronous Workflows\nClean Architecture & SOLID Principles\nRobust Error Handling & Logging (SLF4J/Logback)',
      orderIndex: 1,
      active: true,
    },
    {
      title: 'REST API & Microservices Development',
      tagline: 'Secure, documented, and resilient API ecosystems',
      description: 'Building production-ready RESTful APIs and distributed microservices with Spring Cloud, JWT/OAuth2 security, API Gateway routing, and comprehensive OpenAPI/Swagger documentation.',
      iconName: 'Code',
      features: 'Secure RESTful & GraphQL Endpoints\nSpring Security with JWT Authentication\nOpenAPI / Swagger Auto-Documentation\nResilient Inter-Service Communication',
      orderIndex: 2,
      active: true,
    },
    {
      title: 'Full-Stack Web Application Development',
      tagline: 'End-to-end modern web applications with seamless UX',
      description: 'Creating end-to-end web applications combining robust Java/Spring Boot backends with lightning-fast, reactive frontends built on React.js, Next.js, and Tailwind CSS.',
      iconName: 'Globe',
      features: 'React.js & Next.js Dynamic Interfaces\nState Management & Real-Time Sync\nTailwind CSS Pixel-Perfect Responsive Layouts\nEnd-to-End Type Safety & Data Validation',
      orderIndex: 3,
      active: true,
    },
    {
      title: 'Database Design & Performance Tuning',
      tagline: 'Optimized relational schemas, query indexing, and caching',
      description: 'Architecting robust database schemas in PostgreSQL/MySQL, writing efficient SQL queries, optimizing Hibernate/JPA mappings to eliminate N+1 queries, and implementing Redis distributed caching.',
      iconName: 'Database',
      features: 'Relational Schema Design & Normalization\nQuery Profiling & Index Optimization\nRedis Distributed Caching Integration\nDatabase Migrations & Data Integrity',
      orderIndex: 4,
      active: true,
    },
    {
      title: 'System Debugging & Code Optimization',
      tagline: 'Profiling bottlenecks, memory leak fixes, and refactoring',
      description: 'Deep-dive debugging for complex Java applications, memory leak identification using JVM profilers, unit test coverage with JUnit & Mockito, and legacy code modernization.',
      iconName: 'Wrench',
      features: 'JVM Performance & Garbage Collection Tuning\nUnit & Integration Testing (JUnit 5, Mockito)\nBug Fixing & Latency Bottleneck Resolution\nCode Modernization & Refactoring',
      orderIndex: 5,
      active: true,
    },
    {
      title: 'Dockerization & Deployment Automation',
      tagline: 'Containerized environments and smooth CI/CD setups',
      description: 'Packaging applications into lightweight, production-ready Docker containers and orchestrating deployments with Docker Compose and automated GitHub Actions pipelines.',
      iconName: 'Box',
      features: 'Multi-Stage Docker Builds for Java/React\nDocker Compose Multi-Container Orchestration\nEnvironment-Specific Configuration Management\nCloud Deployment Support',
      orderIndex: 6,
      active: true,
    },
  ];

  for (const s of services) {
    await prisma.service.create({ data: s });
  }
  console.log(`✅ Seeded ${services.length} services.`);

  // 7. Projects
  await prisma.project.deleteMany({});
  const projects = [
    {
      title: 'NexusCommerce – Distributed Microservices Platform',
      slug: 'nexuscommerce-microservices-platform',
      tagline: 'High-throughput e-commerce microservices engine built with Spring Boot 3 & Kafka',
      description: 'A cloud-native e-commerce backend architected with distributed microservices. Features dedicated microservices for Product Catalog, Order Management, Payment Processing, and Notification Dispatch. Leverages Apache Kafka for asynchronous event-driven messaging, Redis for distributed session caching, and Spring Cloud Gateway for centralized API routing and rate-limiting.',
      architecture: 'Spring Cloud API Gateway routes incoming client traffic. Eureka Server provides service discovery. Inter-service asynchronous communication is handled by Apache Kafka event streams. PostgreSQL powers transactional data stores with Spring Data JPA and Hibernate 2nd-level caching.',
      category: 'Microservices',
      imageUrl: '/assets/projects/nexuscommerce.jpg',
      techStack: 'Java 21, Spring Boot 3, Spring Cloud, Apache Kafka, Redis, PostgreSQL, Docker, Next.js',
      githubUrl: 'https://github.com/rajatpotdar/nexuscommerce-microservices',
      liveUrl: 'https://nexuscommerce-demo.vercel.app',
      featured: true,
      orderIndex: 1,
      published: true,
      metrics: '3,500+ Req/Sec Capacity, Sub-45ms Response Latency, 99.9% Uptime',
    },
    {
      title: 'VaultBank – Enterprise Core Banking & Ledger API',
      slug: 'vaultbank-core-banking-api',
      tagline: 'ACID-compliant double-entry banking system with strict audit logs and JWT authorization',
      description: 'A mission-critical financial backend system implementing double-entry bookkeeping ledgers, multi-currency transactions, idempotency keys, and role-based access control (RBAC). Incorporates pessimistic locking on ledger balances to guarantee zero race conditions during concurrent fund transfers.',
      architecture: 'Built using Domain-Driven Design (DDD). Uses Spring Security 6 with asymmetric RSA-signed JWT tokens. Relational PostgreSQL schema enforced with strict foreign-key integrity, check constraints, and historical transaction audit tables.',
      category: 'Backend Systems',
      imageUrl: '/assets/projects/vaultbank.jpg',
      techStack: 'Java 21, Spring Boot, Spring Security, PostgreSQL, Hibernate, Docker, JUnit 5',
      githubUrl: 'https://github.com/rajatpotdar/vaultbank-core-banking-api',
      liveUrl: 'https://vaultbank-api.rajatpotdar.dev',
      featured: true,
      orderIndex: 2,
      published: true,
      metrics: '100% Zero Double-Spend Guarantee, 150+ Unit/Integration Tests',
    },
    {
      title: 'MedSync – Healthcare & Smart Patient Care Portal',
      slug: 'medsync-smart-healthcare-portal',
      tagline: 'Full-stack hospital management & real-time doctor appointment booking system',
      description: 'A comprehensive medical workflow portal that bridges patients, doctors, and laboratory staff. Allows seamless slot booking, digital prescription generation, automated SMS/Email reminders, and secure medical document storage.',
      architecture: 'Spring Boot REST backend communicating with a React frontend styled with Tailwind CSS. Includes Spring Scheduler for automated prescription reminders and WebSockets for real-time live queue tracking in hospital clinics.',
      category: 'Full-Stack Web',
      imageUrl: '/assets/projects/medsync.jpg',
      techStack: 'Java, Spring Boot, React.js, Tailwind CSS, MySQL, WebSockets, JWT',
      githubUrl: 'https://github.com/rajatpotdar/medsync-hospital-portal',
      liveUrl: 'https://medsync-demo.vercel.app',
      featured: true,
      orderIndex: 3,
      published: true,
      metrics: 'Tested with 500+ Mock Concurrent Bookings, 100% Mobile Responsive',
    },
    {
      title: 'CampusSphere – MIT Resource & Lab Booking Engine',
      slug: 'campussphere-resource-booking',
      tagline: 'Automated campus facility and hardware lab reservation platform for MIT students',
      description: 'Developed specifically to streamline laboratory equipment, seminar halls, and project workstation reservations across MIT departments. Features conflict-free dynamic schedule allocation, faculty approval workflows, and QR-code-based check-in.',
      architecture: 'Layered Spring Boot application paired with Next.js App Router client. Employs database row locking and Redis-based slot reservation timeouts to prevent duplicate booking conflicts.',
      category: 'Full-Stack Web',
      imageUrl: '/assets/projects/campussphere.jpg',
      techStack: 'Java, Spring Boot, Next.js, PostgreSQL, Tailwind CSS, REST APIs',
      githubUrl: 'https://github.com/rajatpotdar/campussphere-mit-booking',
      liveUrl: 'https://campussphere-mit.vercel.app',
      featured: true,
      orderIndex: 4,
      published: true,
      metrics: 'Eliminated manual booking overlaps by 100% in departmental trials',
    },
    {
      title: 'AlgoTrader – Real-Time Stock Analytics & Portfolio Tracker',
      slug: 'algotrader-stock-analytics',
      tagline: 'Algorithmic market data aggregation and portfolio simulation engine',
      description: 'A high-performance Java analytics tool that processes live market tick feeds, computes moving averages (SMA/EMA) and RSI indicators in real-time, and generates automated backtest simulation reports.',
      architecture: 'Multithreaded Java core utilizing ForkJoinPool and Java Concurrency primitives for high-speed mathematical computations and historical price simulation runs.',
      category: 'Backend Systems',
      imageUrl: '/assets/projects/algotrader.jpg',
      techStack: 'Java 21, Concurrency API, Spring Boot, REST APIs, Chart.js',
      githubUrl: 'https://github.com/rajatpotdar/algotrader-java-engine',
      liveUrl: 'https://algotrader.rajatpotdar.dev',
      featured: false,
      orderIndex: 5,
      published: true,
      metrics: 'Calculates technical indicators across 10,000 historical bars in < 12ms',
    },
    {
      title: 'DevPulse – Developer Job & Tech Community Portal',
      slug: 'devpulse-job-community-platform',
      tagline: 'Community portal with search, tag filters, and recruiter applicant tracking',
      description: 'A specialized platform connecting software developers with relevant opportunities. Features full-text search across job postings, resume parsing insights, discussion boards, and recruiter candidate management.',
      architecture: 'Spring Boot REST backend with Hibernate Search & PostgreSQL full-text index support. Integrated with secure role-based JWT auth for candidates and recruiters.',
      category: 'Full-Stack Web',
      imageUrl: '/assets/projects/devpulse.jpg',
      techStack: 'Java, Spring Boot, React, PostgreSQL, Docker, Tailwind CSS',
      githubUrl: 'https://github.com/rajatpotdar/devpulse-community',
      liveUrl: 'https://devpulse-demo.vercel.app',
      featured: false,
      orderIndex: 6,
      published: true,
      metrics: 'Instant search response times under 20ms',
    },
  ];

  for (const p of projects) {
    await prisma.project.create({ data: p });
  }
  console.log(`✅ Seeded ${projects.length} showcase projects.`);

  // 8. Blog Posts
  await prisma.blogPost.deleteMany({});
  const blogPosts = [
    {
      title: 'Mastering Spring Boot 3 Performance: Virtual Threads, Connection Pools & JVM Optimization',
      slug: 'mastering-spring-boot-3-performance-virtual-threads',
      summary: 'An in-depth guide on maximizing throughput in Java 21 and Spring Boot 3 applications using Project Loom Virtual Threads, HikariCP pool tuning, and GC optimization.',
      category: 'Java & Spring',
      tags: 'Java 21, Spring Boot 3, Virtual Threads, Performance, HikariCP, JVM',
      readTime: '7 min read',
      published: true,
      views: 1420,
      coverImage: '/assets/blog/virtual-threads.jpg',
      content: `### Introduction to Modern Java Concurrency

With Java 21 LTS, the Java ecosystem underwent a monumental evolution with **Virtual Threads (Project Loom)**. In traditional Spring Boot applications, each HTTP request was mapped directly to an operating system (OS) platform thread. This limited concurrency when threads blocked on database I/O or downstream REST calls.

\`\`\`java
@Configuration
public class ThreadConfig {
    @Bean
    public TomcatProtocolHandlerCustomizer<?> protocolHandlerVirtualThreadExecutorCustomizer() {
        return protocolHandler -> {
            protocolHandler.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
        };
    }
}
\`\`\`

### 1. Enabling Virtual Threads in Spring Boot 3.2+

In Spring Boot 3.2 and later, enabling virtual threads for embedded Tomcat and asynchronous task execution is as straightforward as setting one configuration property:

\`\`\`properties
spring.threads.virtual.enabled=true
\`\`\`

When this flag is enabled:
- Incoming HTTP requests are handled by lightweight virtual threads.
- \`@Async\` task executors automatically switch to virtual thread execution.
- I/O blocking operations yield CPU carrier threads back to the pool, resulting in massive scalability for I/O-bound workloads.

### 2. HikariCP Database Connection Pool Sizing

A common pitfall is over-allocating database connections when switching to virtual threads. Remember: **Virtual threads do not make your database CPU faster**.

Follow the Postgres recommended formula for connection pool sizing:

$$\\text{pool\\_size} = (\\text{core\\_count} \\times 2) + \\text{effective\\_spindle\\_count}$$

For a standard 4-core server, a HikariCP pool of 10 to 15 connections with aggressive leak detection often outperforms an over-allocated pool of 100 connections!

\`\`\`yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 15
      minimum-idle: 5
      idle-timeout: 30000
      max-lifetime: 1800000
      connection-timeout: 20000
      leak-detection-threshold: 2000
\`\`\`

### 3. Avoiding the JPA N+1 Query Trap

The single biggest source of backend latency in Spring Data JPA applications is the infamous N+1 query problem caused by lazy loading relationships inside loops.

Always leverage **Entity Graphs** or explicit **JOIN FETCH** queries:

\`\`\`java
public interface OrderRepository extends JpaRepository<Order, Long> {
    @Query("SELECT o FROM Order o JOIN FETCH o.items JOIN FETCH o.customer WHERE o.id = :id")
    Optional<Order> findByIdWithDetails(@Param("id") Long id);
}
\`\`\`

### Conclusion
By combining Virtual Threads in Java 21, disciplined HikariCP pool tuning, and optimized JPA queries, Spring Boot applications achieve phenomenal throughput with rock-solid stability!`,
    },
    {
      title: 'Architecting Resilient Distributed Systems with Spring Cloud, Kafka, and Resilience4j',
      slug: 'architecting-resilient-distributed-systems-kafka-resilience4j',
      summary: 'Learn how to build fault-tolerant microservice architectures that gracefully handle network partitions, rate limits, and service failures.',
      category: 'System Design',
      tags: 'Microservices, Spring Cloud, Kafka, Resilience4j, Circuit Breaker, Architecture',
      readTime: '9 min read',
      published: true,
      views: 980,
      coverImage: '/assets/blog/resilience-kafka.jpg',
      content: `### The Reality of Distributed Systems

In monolithic applications, function calls are fast and deterministic. In distributed microservices, network partitions, intermittent service failures, and latency spikes are guaranteed realities.

Building resilient systems requires three foundational pillars:
1. **Circuit Breakers and Fallbacks** (via Resilience4j)
2. **Asynchronous Decoupling** (via Apache Kafka)
3. **Idempotent Consumers** (to safely handle duplicate events)

### Implementing Circuit Breakers with Resilience4j

When a downstream payment gateway or inventory service slows down, an unprotected caller can exhaust all available threads waiting for timeouts. A circuit breaker automatically trips and returns a fallback response without blocking server resources.

\`\`\`java
@Service
public class PaymentClientService {

    private static final Logger log = LoggerFactory.getLogger(PaymentClientService.class);

    @CircuitBreaker(name = "paymentService", fallbackMethod = "processPaymentFallback")
    @Retry(name = "paymentService")
    public PaymentResponse processTransaction(PaymentRequest request) {
        // External HTTP API call to payment gateway
        return restTemplate.postForObject("/api/v1/payments", request, PaymentResponse.class);
    }

    public PaymentResponse processPaymentFallback(PaymentRequest request, Throwable t) {
        log.warn("Payment gateway currently unavailable. Enqueuing for offline processing. Reason: {}", t.getMessage());
        return new PaymentResponse(request.getOrderId(), PaymentStatus.QUEUED_FOR_RETRY);
    }
}
\`\`\`

### Event-Driven Asynchronous Communication with Kafka

For workflows that do not require an immediate synchronous response (e.g. order confirmation emails, inventory deductions, analytics logging), publish events to Kafka topics rather than chaining synchronous REST requests:

\`\`\`java
@Component
public class OrderEventPublisher {

    private final KafkaTemplate<String, OrderCreatedEvent> kafkaTemplate;

    public OrderEventPublisher(KafkaTemplate<String, OrderCreatedEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishOrderCreated(Order order) {
        OrderCreatedEvent event = new OrderCreatedEvent(order.getId(), order.getCustomerId(), order.getTotalAmount());
        kafkaTemplate.send("order-created-events", order.getId().toString(), event);
    }
}
\`\`\`

### Key Takeaways
- Never let one failing microservice cascade into a full system blackout.
- Decouple non-blocking workflows using event streams.
- Ensure all message consumers are strictly idempotent by tracking processed message IDs in Redis or PostgreSQL.`,
    },
    {
      title: 'Cracking Data Structures & Algorithms: The Journey from MIT to 380+ Solved Problems',
      slug: 'cracking-dsa-journey-mit-to-380-problems',
      summary: 'My structured strategy for mastering Arrays, Dynamic Programming, Graphs, and Trees in Java while balancing final-year engineering coursework at MIT.',
      category: 'Career & Learning',
      tags: 'DSA, LeetCode, Java, MIT, Algorithms, Problem Solving, Career',
      readTime: '6 min read',
      published: true,
      views: 1850,
      coverImage: '/assets/blog/dsa-journey.jpg',
      content: `### Why Problem Solving Matters for Backend Engineers

As a final-year engineering student at MIT, people often ask: *"Why spend hundreds of hours on LeetCode when real-world development is mostly about frameworks and APIs?"*

The answer is simple: **Intuition for time and space complexity transforms how you write production backend code.** When you understand how HashMap collisions work under the hood, or why binary search patterns optimize range queries, you automatically architect faster database queries and cleaner algorithms.

### My 4-Phase DSA Mastery Framework

1. **Phase 1: Core Fundamentals & Patterns (Java Collections)**
   - Mastered the internal mechanics of \`ArrayList\`, \`HashMap\`, \`TreeMap\`, and \`PriorityQueue\`.
   - Focused heavily on Two Pointers, Sliding Window, and Prefix Sums.

2. **Phase 2: Recursion, Trees & Backtracking**
   - Deep dive into Binary Trees, Binary Search Trees (BST), and Graph Traversals (BFS / DFS).
   - Solved classic shortest-path algorithms: Dijkstra's and Topological Sort.

3. **Phase 3: Dynamic Programming & Greedy Approaches**
   - Built bottom-up memoization and tabulation frameworks for 1D and 2D DP problems (Knapsack variations, Longest Common Subsequence).

4. **Phase 4: System-Oriented Application**
   - Applied LRU Cache, Trie prefix trees, and custom thread-safe queues to real-world Java projects.

### Tips for Fellow Engineering Students
- Quality over quantity: Analyze optimal time and space complexity for every solution.
- Write clean, idiomatic Java with meaningful variable names rather than cryptic shorthand.
- Consistency is king: Solving 2 problems every single day compounds exponentially over a year!`,
    },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.create({ data: post });
  }
  console.log(`✅ Seeded ${blogPosts.length} comprehensive technical articles.`);

  // 9. Certifications & Achievements
  await prisma.certification.deleteMany({});
  const certifications = [
    {
      title: 'Oracle Certified Associate: Java SE Programmer',
      issuer: 'Oracle University',
      issueDate: '2025',
      credentialUrl: 'https://catalog-education.oracle.com',
      imageUrl: '/assets/certs/oracle-java.png',
      category: 'Certification',
      orderIndex: 1,
    },
    {
      title: 'Spring Certified Professional (Spring Boot & Microservices)',
      issuer: 'VMware Tanzu / Spring Academy',
      issueDate: '2025',
      credentialUrl: 'https://spring.academy',
      imageUrl: '/assets/certs/spring-certified.png',
      category: 'Certification',
      orderIndex: 2,
    },
    {
      title: 'Java (Advanced) & SQL (Advanced) 5-Star Gold Badge',
      issuer: 'HackerRank',
      issueDate: '2024',
      credentialUrl: 'https://hackerrank.com',
      imageUrl: '/assets/certs/hackerrank-gold.png',
      category: 'Award',
      orderIndex: 3,
    },
    {
      title: '1st Runner-Up – State Level Tech-Sprint Hackathon',
      issuer: 'MIT Engineering Conclave',
      issueDate: '2024',
      credentialUrl: 'https://mit.asia',
      imageUrl: '/assets/certs/hackathon-winner.png',
      category: 'Hackathon',
      orderIndex: 4,
    },
  ];

  for (const cert of certifications) {
    await prisma.certification.create({ data: cert });
  }
  console.log(`✅ Seeded ${certifications.length} certifications and achievements.`);

  // 10. Testimonials
  await prisma.testimonial.deleteMany({});
  const testimonials = [
    {
      name: 'Dr. S. K. Kulkarni',
      role: 'Head of Department (CSE)',
      organization: 'MIT – Maharashtra Institute of Technology',
      content: 'Rajat is among the most dedicated and technically proficient students in his final-year batch. His depth in Java backend concepts, object-oriented design, and enthusiastic approach to complex engineering problems make him a standout developer.',
      avatarUrl: '/assets/avatars/mentor-1.jpg',
      rating: 5,
      orderIndex: 1,
      approved: true,
    },
    {
      name: 'Vikram Joshi',
      role: 'Senior Engineering Lead',
      organization: 'Innovatech Systems',
      content: 'During his internship, Rajat consistently demonstrated enterprise-grade engineering discipline. He rapidly adapted to our Spring Boot microservices ecosystem, wrote clean unit tests, and noticeably improved our API response latencies.',
      avatarUrl: '/assets/avatars/mentor-2.jpg',
      rating: 5,
      orderIndex: 2,
      approved: true,
    },
    {
      name: 'Ananya Deshmukh',
      role: 'Full-Stack Team Member & Peer',
      organization: 'MIT Capstone Project',
      content: 'Working with Rajat on our campus resource booking project was an incredible experience. He architected the entire database and Spring Boot backend flawlessly, ensuring zero concurrency conflicts and easy integration with our frontend.',
      avatarUrl: '/assets/avatars/mentor-3.jpg',
      rating: 5,
      orderIndex: 3,
      approved: true,
    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }
  console.log(`✅ Seeded ${testimonials.length} testimonials.`);

  // 11. Initial Sample Messages
  await prisma.contactMessage.deleteMany({});
  const sampleMessages = [
    {
      name: 'Tech Talent Acquisition Lead',
      email: 'recruiter@techscale-solutions.com',
      subject: 'Interview Opportunity – Java Backend Engineer Role',
      message: 'Hi Rajat, we came across your projects on Spring Boot microservices and Kafka. We are looking for high-performing final-year engineering graduates for our core backend platform team. Would love to schedule a technical discussion!',
      read: false,
      archived: false,
    },
    {
      name: 'Pooja Sharma',
      email: 'pooja.sharma@startupventures.io',
      subject: 'Consultation for Java REST API Design',
      message: 'Hello Rajat, loved your blog post on Spring Boot 3 performance and virtual threads! We are looking to refactor our backend APIs and would love to consult with you.',
      read: true,
      archived: false,
    },
  ];

  for (const msg of sampleMessages) {
    await prisma.contactMessage.create({ data: msg });
  }
  console.log(`✅ Seeded ${sampleMessages.length} sample contact messages.`);

  console.log('\n🎉 Comprehensive database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
