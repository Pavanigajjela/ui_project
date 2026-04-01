const courses = [
  {
    id: 1,
    title: "React for Beginners",
    instructor: "John Doe",
    rating: 4.5,
    price: 499,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Learn React from scratch with hands-on projects.",
    curriculum: [
      { title: "Introduction", content: "What is React?" },
      { title: "Components", content: "Understanding components" },
      { title: "Hooks", content: "useState, useEffect" }
    ]
  },
  {
    id: 2,
    title: "UI/UX Design Basics",
    instructor: "Jane Smith",
    rating: 4.2,
    price: 399,
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Master the fundamentals of UI/UX design.",
    curriculum: [
      { title: "Basics", content: "Intro to UI/UX" },
      { title: "Wireframing", content: "Creating layouts" },
      { title: "Prototyping", content: "Design tools" }
    ]
  },
  {
    id: 3,
    title: "Python Masterclass",
    instructor: "David",
    rating: 4.7,
    price: 599,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Become a Python expert from beginner to advanced.",
    curriculum: [
      { title: "Syntax", content: "Python basics" },
      { title: "Data Structures", content: "Lists, tuples, dict" },
      { title: "Projects", content: "Real-world apps" }
    ]
  },
  {
    id: 4,
    title: "Java Programming",
    instructor: "Alex",
    rating: 4.3,
    price: 499,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Learn Java programming from basics.",
    curriculum: [
      { title: "Intro", content: "Java overview" },
      { title: "OOP", content: "Classes & objects" },
      { title: "Advanced", content: "Exception handling" }
    ]
  },
  {
    id: 5,
    title: "Full Stack Web Dev",
    instructor: "Michael",
    rating: 4.8,
    price: 799,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Become a full stack developer.",
    curriculum: [
      { title: "Frontend", content: "HTML, CSS, JS" },
      { title: "Backend", content: "Node.js basics" },
      { title: "Database", content: "MongoDB" }
    ]
  },
  {
    id: 6,
    title: "Data Science Bootcamp",
    instructor: "Sophia",
    rating: 4.6,
    price: 699,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Kickstart your data science career.",
    curriculum: [
      { title: "Data Analysis", content: "Pandas basics" },
      { title: "Visualization", content: "Matplotlib" },
      { title: "ML Intro", content: "Machine learning basics" }
    ]
  },
  {
    id: 7,
    title: "Machine Learning",
    instructor: "Robert",
    rating: 4.7,
    price: 899,
    image: "https://images.unsplash.com/photo-1581090700227-1e8b57c9b2b4",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Learn ML algorithms and models.",
    curriculum: [
      { title: "Intro", content: "What is ML?" },
      { title: "Models", content: "Regression, classification" },
      { title: "Projects", content: "Hands-on ML" }
    ]
  },
  {
    id: 8,
    title: "Cyber Security Basics",
    instructor: "Chris",
    rating: 4.4,
    price: 499,
    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Understand cyber security fundamentals.",
    curriculum: [
      { title: "Security", content: "Basics of security" },
      { title: "Threats", content: "Types of attacks" },
      { title: "Protection", content: "Safety techniques" }
    ]
  },
  {
    id: 9,
    title: "Android App Development",
    instructor: "Emma",
    rating: 4.5,
    price: 599,
    image: "https://images.unsplash.com/photo-1512499617640-c2f999098c01",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Build Android apps using Java/Kotlin.",
    curriculum: [
      { title: "Intro", content: "Android basics" },
      { title: "UI", content: "Layouts & design" },
      { title: "Deployment", content: "Publish apps" }
    ]
  },
  {
    id: 10,
    title: "Cloud Computing AWS",
    instructor: "Daniel",
    rating: 4.6,
    price: 899,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Learn cloud computing with AWS.",
    curriculum: [
      { title: "Intro", content: "Cloud basics" },
      { title: "AWS", content: "Core services" },
      { title: "Deployment", content: "Hosting apps" }
    ]
  }
];

export default courses;