import { useState, useEffect } from "react";
import { Input } from "../ui/input";

type Props = {
  ideas: string[]; // Array of ideas to type
  name:string;
  setName:(name:string) => void;
};

const TyperInput = ({ ideas,name,setName }: Props) => {
  const [placeholder, setPlaceholder] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const typingSpeed = 100; // Speed of typing effect (ms per character)
  const deletingSpeed = 50; // Speed of deleting effect (ms per character)
  const pauseDuration = 1000; // Pause before deletion starts (ms)
  const switchDuration = 500; // Pause before switching to next word (ms)

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isDeleting && currentCharIndex < ideas[currentIndex].length) {
      // Typing phase
      timeout = setTimeout(() => {
        setPlaceholder((prev) => prev + ideas[currentIndex][currentCharIndex]);
        setCurrentCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (!isDeleting && currentCharIndex === ideas[currentIndex].length) {
      // Pause before deleting
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && placeholder.length > 0) {
      // Deleting phase
      timeout = setTimeout(() => {
        setPlaceholder((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else if (isDeleting && placeholder.length === 0) {
      // Pause before switching to next word
      timeout = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ideas.length);
        setCurrentCharIndex(0);
        setIsDeleting(false);
      }, switchDuration);
    }

    return () => clearTimeout(timeout);
  }, [currentIndex, ideas, isDeleting, placeholder, currentCharIndex]);

  return (
    <Input
      id="name"
      type="text"
      placeholder={placeholder}
      className="!w-full !rounded-xl focus-visible:border-foreground"
      value={name}
      onChange={(e)=> setName(e.target.value)}
    />
  );
};

export default TyperInput;
