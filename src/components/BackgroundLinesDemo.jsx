import React from "react";
import { BackgroundLines } from "../components/background-lines";
import { Button } from '@mantine/core';
import { Link } from "react-router-dom";

export function BackgroundLinesDemo() {
  return (
    <BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
      <h2 className="bg-clip-text text-transparent text-center bg-linear-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
        ExpenseTracker <br /> Manage your expenses with ease
      </h2>
      <p className="max-w-xl mx-auto text-sm md:text-lg text-neutral-700 dark:text-neutral-400 text-center">
        Track your daily spending, categorize expenses, and stay in control of
        your finances.
      </p>
      <Link to="login">
      <Button variant="filled" color="rgba(59, 55, 55, 1)" radius="lg">Dive to track your expense</Button>
      </Link>
    </BackgroundLines>
  );
}
