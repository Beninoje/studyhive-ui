import React, { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { ChevronDown } from "lucide-react";

type Props = {
    setBirthMonth: (month:string) => void;
    birthMonth:string;
};

const months = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const MonthDropDown = ({setBirthMonth,birthMonth}: Props) => {
  const [selectedMonth, setSelectedMonth] = useState("Month");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="!border">
        <button className="flex items-center justify-between w-full px-4 py-2 !rounded-xl text-left border !border-[#262626]  focus:outline-none  focus:ring-0">
          <span className="text-zinc-400">{birthMonth}</span>
          <ChevronDown className="w-5 h-5 text-zinc-500" />
        </button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="!w-72 h-56 !border-none overflow-auto scrollbar-hide !border !border-[#262626]">
        <DropdownMenuRadioGroup value={birthMonth} onValueChange={setBirthMonth}>
          {months.map((month) => (
            <DropdownMenuRadioItem key={month} value={month}>
              {month}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MonthDropDown;
