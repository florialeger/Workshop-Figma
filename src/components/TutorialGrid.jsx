import React from "react";
import { TutorialCard } from "@/components/TutorialCard";

export function TutorialGrid({ tutorials }) {
  return (
    <div className="max-w-lg mx-auto pb-16">
      <p className="font-semibold mb-8">Tutorials</p>
      <div className="flex flex-col gap-8">
        {tutorials.map((tutorial) => (
          <TutorialCard key={tutorial.id} tutorial={tutorial} />
        ))}
      </div>
    </div>
  );
}
