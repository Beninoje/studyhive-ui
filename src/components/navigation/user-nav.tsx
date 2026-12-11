"use client";

import Link from "next/link";
import { CreditCardIcon, Gem, LayoutGrid, LogOut, User2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { User } from "@prisma/client";






type Props = {
  user:User;
};

export function UserNav({user}: Props) {

  const { signOut } = useClerk()
  const router = useRouter()


  
  return (
    <DropdownMenu>
      <TooltipProvider disableHoverableContent>
        <Tooltip delayDuration={100}>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              {user ? (
                <Button
                variant="outline"
                className="relative h-8 w-8 rounded-full"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src="#" alt="Avatar" />
                  <AvatarFallback className="bg-transparent">
                  {user && user?.name
                    .split(" ")
                    .map((name: string) => name.charAt(0))
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
                </Avatar>
              </Button>
              ):(
                <Link href="/auth/sign-in">
                  <Avatar className="h-8 w-8">
                  <AvatarImage src="#" alt="Avatar" />
                </Avatar>
                </Link>
              )}
              
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent side="bottom">Profile</TooltipContent>
        </Tooltip>
      </TooltipProvider>
{user ? (
  <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem className="hover:cursor-pointer" asChild>
            <Link href="/app/account" className="flex items-center">
              <User2 className="w-4 h-4 mr-3 text-muted-foreground" />
              Account
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem className="hover:cursor-pointer" asChild>
            <Link href="/app/billing" className="flex items-center">
              <CreditCardIcon className="w-4 h-4 mr-3 text-muted-foreground" />
              Billing
            </Link>
          </DropdownMenuItem>
     
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="hover:cursor-pointer" onClick={()=> signOut()}>
          <LogOut className="w-4 h-4 mr-3 text-muted-foreground" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
):(
  null
)}
      
    </DropdownMenu>
  );
}