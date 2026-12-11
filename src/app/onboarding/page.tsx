"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import OnboardingStepIdentifier from "@/components/navigation/onboarding-step-identifier";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import TyperInput from "@/components/onboarding/typer-input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { LoaderIcon } from "lucide-react";
import { containerVariants, ideas, itemVariants, programs, recommandtionOptions, stepVariants, studyOptions } from "@/utils/constants/onboarding";
import MonthDropDown from "@/components/onboarding/month-dropdown";
import { toast } from "sonner";



const Onboarding = () => {

  const router = useRouter();
  // const { updateUserProfile } = useUserProfile();
  const [step, setStep] = useState(0);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [birthMonth, setBirthMonth] = useState("Month");
  const [birthYear, setBirthYear] = useState("");
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [selectedStudyGoals, setSelectedStudyGoals] = useState<string | null>(null);
  const [selectedReferals, setSelectedReferals] = useState<string | null>(null);
  const [hiveName, setHiveName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isStepValid = () => {
    switch(step) {
      case 0:
        return firstName.trim() !== "" && lastName.trim() !== "" && birthDay.trim() !== "" && birthMonth !== "Month" && birthYear.trim() !== "";
      case 1:
        return hiveName.trim() !== "";
      case 2:
        return selectedProgram !== null;
      case 3:
        return selectedStudyGoals !== null;
      case 4:
        return selectedReferals !== null;
      default:
        return false;
    }
  };

  const handleProgramSelect = (programName: string) => {
    setSelectedProgram(programName); 
  };
  const handleStudyGoalsChecked = (studyGoalOption: string) => {
    setSelectedStudyGoals(studyGoalOption)
  };
  const handleReferalsChecked = (referalOption: string) => {
    setSelectedReferals(referalOption);
  };

  const handleNext = async () => {
    if (!isStepValid()) {
      toast.error("Please fill out all required fields before proceeding");
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName,
          lastName,
          birthDay,
          birthMonth,
          birthYear,
          hiveName,
          selectedProgram,
          selectedStudyGoals,
          selectedReferals,
          step
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.errors) {
          data.errors.forEach((err: string) => toast.error(err));
          setIsSubmitting(false);
        } else {
          toast.error(data.error || "Something went wrong");
          setIsSubmitting(false);
        }
        return;
      }
      if (step < 4) {
        setStep((prev) => prev + 1);
      } else {
        // Update the user profile in context to mark onboarding as completed
        // updateUserProfile({ onboardingCompleted: true });
        router.push("/hives");
      }
      setIsSubmitting(false);
    } catch (error) {
      console.error('Error updating user data:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col justify-between h-screen max-w-3xl mx-auto pt-8 md:pt-4">
      <div className="flex-1 flex flex-col items-start justify-center w-full">
      <AnimatePresence mode="wait">
        {/* Step 1 Bio */}
        {step === 0 && (
          <motion.div
            key={step}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={stepVariants}
            className="flex flex-col space-y-2 text-left w-full"
          >
          <h2 className="text-2xl md:text-3xl font-semibold">Help us personalize your experience</h2>
          <p className="text-sm text-zinc-300">
            Your hive is your personal study space. Choose a name to organize your materials and track your progress.
          </p>
          <div className="w-full flex flex-col pt-2 gap-4">
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <div className="flex-1">
                <Label htmlFor="firstName">First Name</Label>
                <Input 
                  type="text" 
                  name="firstName" 
                  placeholder="Enter your first name..." 
                  className="!mt-2 !rounded-xl focus-visible:border-foreground"
                  value={firstName}
                  onChange={(e)=> setFirstName(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <Label htmlFor="lastName">Last Name</Label>
                <Input 
                  type="text" 
                  name="lastName" 
                  placeholder="Enter your last name..." 
                  className="!mt-2 !rounded-xl focus-visible:border-foreground"
                  value={lastName}
                  onChange={(e)=> setLastName(e.target.value)}
                />
              </div>
            </div>
            <div className="py-4">
              <div className="">
                <Label htmlFor="name">What is your birthdate?</Label>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-2 pt-2">
                <div className="flex w-full items-center gap-2">
                  <Input 
                    type="number" 
                    placeholder="DD" 
                    value={birthDay} 
                    className="w-[100px] !rounded-xl focus-visible:border-foreground"
                    onChange={(e)=> setBirthDay(e.target.value)}/>
                  <MonthDropDown setBirthMonth={setBirthMonth} birthMonth={birthMonth}/>
                </div>
                <div className="w-full">
                  <Input 
                    type="number" 
                    placeholder="YYYY" 
                    className="!rounded-xl focus-visible:border-foreground "
                    value={birthYear}
                    onChange={(e)=>setBirthYear(e.target.value)}/> 
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        )}
        {/* Step 1 Name of Hive */}
        {step === 1 && (
          <motion.div
            key={step}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={stepVariants}
            className="flex flex-col space-y-2 text-left w-full"
          >
            <h2 className="text-2xl md:text-3xl font-semibold">Name your Hive</h2>
            <p className="text-sm text-zinc-300">
              Your hive is your personal study space. Choose a name to organize your materials and track your progress.
            </p>
            <div className="w-full py-4">
              <TyperInput ideas={ideas} name={hiveName} setName={setHiveName} />
            </div>
          </motion.div>
        )}
        {/* Step 2: Name of Program */}
        {step === 2 && (
          <motion.div
            key={`step-${step}`}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={containerVariants}
            className="flex flex-col space-y-2 text-left w-full"
          >
            <h2 className="text-2xl md:text-3xl font-semibold">What program are you in?</h2>
            <p className="text-sm text-zinc-300">Select one of the following programs listed below</p>
            <motion.div 
                className="checkbox-wrapper-16 grid grid-cols-2 lg:grid-cols-4 gap-2 py-6 w-full"
            >
              {programs.map((program) => (
                <motion.label key={program.name} variants={itemVariants} className="checkbox-wrapper  !col-span-1 w-full">
                  <input
                    className="checkbox-input"
                    type="checkbox"
                    checked={selectedProgram === program.name}
                    onChange={() => handleProgramSelect(program.name)}
                  />
                  <motion.span
                    className={`checkbox-tile px-3 md:px-5 py-6 flex flex-col !items-start !bg-transparent border 
                      ${selectedProgram === program.name ? "!border-orange-400" : "!border-zinc-600"} 
                      !rounded-3xl w-full`}
                      variants={itemVariants}
                  >
                    <span className={`checkbox-icon ${selectedProgram === program.name ? '!text-orange-400' : '!text-white'}`}>
                      {program.icon}
                    </span>
                    <span className={`checkbox-label text-xs md:text-[13px] ${selectedProgram === program.name ? '!text-orange-300' : '!text-zinc-300'} font-semibold pt-3`}>
                      {program.name}
                    </span>
                  </motion.span>
                </motion.label>
              ))}
            </motion.div>
          </motion.div>
        )}
        {/* Step 3: Study Goal */}
        {step === 3 && (
          <motion.div
            key={`step-${step}`}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={containerVariants}
            className="flex flex-col space-y-2 text-left w-full"
          >
            <h2 className="text-3xl font-semibold">What is your main study goal?</h2>
            <p className="text-sm text-zinc-300">Select one of the following reasons listed below</p>
            <motion.div 
              className="checkbox-wrapper-16 grid grid-cols-2 lg:grid-cols-4 gap-2 py-6 w-full"
            >
              {studyOptions.map((program) => {
                return (
                  <motion.label key={program.name} variants={itemVariants} className="checkbox-wrapper !col-span-1 w-full">
                    <input
                      className="checkbox-input"
                      type="checkbox"
                      checked={selectedStudyGoals == program.name}
                      onChange={() => handleStudyGoalsChecked(program.name)}
                    />
                    <motion.span 
                      className={`checkbox-tile px-5 py-6 flex flex-col !items-start !bg-transparent border !rounded-3xl w-full
                        ${selectedStudyGoals == program.name ? "!border-orange-400 text-orange-400" : "!border-zinc-600 !text-zinc-300"}`}
                      variants={itemVariants}
                    >
                      <span className={`checkbox-icon ${selectedStudyGoals == program.name ? "!text-orange-400" : "!text-white"}`}>
                        {program.icon}
                      </span>
                      <span className={`checkbox-label text-xs md:text-[13px] ${selectedStudyGoals == program.name ? "!text-orange-300" : "!text-zinc-300"} text-left font-semibold pt-2`}>
                        {program.name}
                      </span>
                    </motion.span>
                  </motion.label>
                );
              })}
            </motion.div>
          </motion.div>
        )}
        {/* Step 4: Referal Section */}
        {step === 4 && (
          <motion.div
            key={`step-${step}`}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={containerVariants}
            className="flex flex-col space-y-2 text-left w-full"
          >
            <h2 className="text-2xl md:text-3xl font-semibold">How did you hear about StudyHive?</h2>
            <p className="text-sm text-zinc-300">Your feedback helps us improve and reach more students like you.  </p>
            <motion.div 
                className="checkbox-wrapper-16 grid grid-cols-2 lg:grid-cols-4 gap-2 py-6 w-full"
            >
               {recommandtionOptions.map((program) => {
                return (
                  <motion.label key={program.name} variants={itemVariants} className="checkbox-wrapper !col-span-1 w-full">
                    <input
                      className="checkbox-input"
                      type="checkbox"
                      checked={selectedReferals == program.name}
                      onChange={() => handleReferalsChecked(program.name)}
                    />
                    <motion.span 
                      className={`checkbox-tile px-5 py-6 flex flex-col !items-start !bg-transparent border !rounded-3xl w-full
                        ${selectedReferals == program.name ? "!border-orange-400 text-orange-400" : "!border-zinc-600 !text-zinc-300"}`}
                      variants={itemVariants}
                    >
                      <span className={`checkbox-icon ${selectedReferals == program.name ? "!text-orange-400" : "!text-white"}`}>
                        {program.icon}
                      </span>
                      <span className={`checkbox-label text-xs md:text-[13px] ${selectedReferals == program.name ? "!text-orange-300" : "!text-zinc-300"} text-left font-semibold pt-2`}>
                        {program.name}
                      </span>
                    </motion.span>
                  </motion.label>
                );
              })}
            </motion.div>
          </motion.div>
        )}
         <motion.div 
            key={`button-container-${step}`}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={containerVariants}
            className="!my-2 md:mt-6 flex justify-center space-x-4 pb-2 md:pb-6"
          >
            {step < 4 ? (
              <Button 
                className="!rounded-xl w-[100px] !bg-orange-400 hover:!bg-orange-400/80 text-white" 
                onClick={handleNext}
                disabled={!isStepValid() || isSubmitting}
              >
                {isSubmitting ? (<LoaderIcon className="w-5 h-5 animate-spin" />) : "Next"}
              </Button>
            ) : (
              <Button 
                className="!rounded-xl w-[100px] !bg-orange-400 hover:!bg-orange-400/80 text-white"
                onClick={handleNext}
                disabled={!isStepValid() || isSubmitting}
              >
                {isSubmitting ? (<LoaderIcon className="w-5 h-5 animate-spin" />) : "Finish"}
              </Button>
            )}
          </motion.div>
      </AnimatePresence>
      </div>
      <div className="mb-8">
        <OnboardingStepIdentifier step={step} />
      </div>
    </div>
  );
};

export default Onboarding; 