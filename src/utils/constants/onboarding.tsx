import { Atom, Book, Brain, Briefcase, Calculator, Camera, ClipboardList, Code, Facebook, FileText, FlaskConical, Folder, Gavel, Globe, GraduationCap, HardDrive, HeartPulse, HelpCircle, Hourglass, Laptop, Leaf, Linkedin, Mic, MoreHorizontal, Music, Newspaper, Palette, Play, Rocket, Search, Settings, TrendingUp, Users, Video } from "lucide-react";
export const programs = [
  { name: "Computer Science", icon: <Laptop className="!w-5 !h-5" /> },
  { name: "Engineering", icon: <Settings className="!w-5 !h-5" /> },
  { name: "Biology", icon: <FlaskConical className="!w-5 !h-5" /> },
  { name: "Medicine", icon: <HeartPulse className="!w-5 !h-5" /> },
  { name: "Business", icon: <Briefcase className="!w-5 !h-5" /> },
  { name: "Law", icon: <Gavel className="!w-5 !h-5" /> },
  { name: "Psychology", icon: <Brain className="!w-5 !h-5" /> },
  { name: "Mathematics", icon: <Calculator className="!w-5 !h-5" /> },
  { name: "Physics", icon: <Atom className="!w-5 !h-5" /> },
  { name: "Environmental Science", icon: <Leaf className="!w-5 !h-5" /> },
  { name: "Political Science", icon: <Globe className="!w-5 !h-5" /> },
  { name: "Education", icon: <Book className="!w-5 !h-5" /> },
];
  export const studyOptions = [
    { name: "Exam prep help", icon: <ClipboardList className="!w-5 !h-5" /> }, // 📝
    { name: "Improve my grades", icon: <TrendingUp className="!w-5 !h-5" /> }, // 📈
    { name: "Summaries & notes", icon: <FileText className="!w-5 !h-5" /> }, // ✍️
    { name: "AI-powered quizzes", icon: <Brain className="!w-5 !h-5" /> }, // 🧠
    { name: "Time management", icon: <Hourglass className="!w-5 !h-5" /> }, // ⏳
    { name: "Organize materials", icon: <Folder className="!w-5 !h-5" /> }, // 📂
];
  export const recommandtionOptions = [
    { name: "Newsletter or Blog", icon: <Newspaper className="!w-5 !h-5" /> }, // 📰  
    { name: "Podcast", icon: <Mic className="!w-5 !h-5" /> }, // 🎙️  
    { name: "Friends or School", icon: <Users className="!w-5 !h-5" /> }, // 🏫  
    { name: "From Work", icon: <Briefcase className="!w-5 !h-5" /> }, // 💼  
    { name: "TikTok", icon: <Play className="!w-5 !h-5" /> }, // 🎵  
    { name: "Google", icon: <Search className="!w-5 !h-5" /> }, // 🔍  
    { name: "YouTube", icon: <Video className="!w-5 !h-5" /> }, // ▶️  
    { name: "Instagram", icon: <Camera className="!w-5 !h-5" /> }, // 📷  
    { name: "LinkedIn", icon: <Linkedin className="!w-5 !h-5" /> }, // 🔗  
    { name: "Facebook", icon: <Facebook className="!w-5 !h-5" /> }, // 📘  
    { name: "Don’t Remember", icon: <HelpCircle className="!w-5 !h-5" /> }, // ❓  
    { name: "Other", icon: <MoreHorizontal className="!w-5 !h-5" /> }, // ➕  
];
export const stepVariants = {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: 50, transition: { duration: 0.5 } },
};
export const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }, // Delay each child by 0.1s
    },
    exit: { opacity: 0, x: 50, transition: { duration: 0.5 } }
  };
  
  export const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };
  export const ideas = [
    'My Study Hive',
    'Science Mastermind',
    'Math Genius Hub',
    'History Buff Hive',
  ];