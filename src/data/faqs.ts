import { membership } from "@/config/membership";

export const faqs = [
  {
    question: "Do you accept my insurance?",
    answer: "Check the insurer list on this page. Your insurer can confirm whether your specific plan includes this office.",
  },
  {
    question: "What are your office hours?",
    answer: "We’re open Monday through Friday from 9 am to 6 pm and Saturday from 9 am to 2 pm.",
  },
  {
    question: "How often should I get a cleaning?",
    answer: "Ask your dentist at your next visit. They can recommend a schedule based on your teeth and gums.",
  },
  {
    question: "Do you offer emergency appointments?",
    answer: "Yes. Call the office to ask about the earliest available urgent appointment.",
  },
  {
    question: "What should I bring to my first visit?",
    answer: "Bring a photo ID, your insurance card if you have one, and a list of your current medications.",
  },
  {
    question: "Can I visit without insurance?",
    answer: `Yes. Our Smile Membership Plan includes two regular cleanings per year, X-rays and exams for ${membership.monthly} a month.`,
  },
];
