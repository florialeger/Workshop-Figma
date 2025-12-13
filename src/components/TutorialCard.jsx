import React from "react";
import { Link } from "react-router-dom";
import { useTutorialProgress } from "@/hooks/useTutorialProgress";

export function TutorialCard({ tutorial }) {
  const { progress } = useTutorialProgress(tutorial.id);

  const getStatusBadge = () => {
    if (progress === "finished") {
      return (
        <span className="bg-status-finished  px-2 py-0.5 rounded-full inline-flex items-center whitespace-nowrap shrink-0">
          <img
            src="/src/assets/icons/Status_Finished.svg"
            alt=""
            className="w-3 h-3"
          />
          <p className="mx-2 text-caption-regular text-label-primary font-medium">
            Finished
          </p>
        </span>
      );
    }
    if (progress === "watched") {
      return (
        <span className="bg-status-watched  px-1 py-0.2 rounded-full inline-flex items-center whitespace-nowrap shrink-0">
          <img
            src="/src/assets/icons/Status_Watched.svg"
            alt=""
            className="w-3 h-3"
          />
          <p className="mx-1 text-caption-regular text-label-primary font-medium">
            Watched
          </p>
        </span>
      );
    }
    return null;
  };

  return (
    <Link to={`/tuto/${tutorial.id}`} className="flex w-full">
      <div className="bg-fill-secondary flex w-full rounded-lg transition-transform hover:scale-[1.02] hover:shadow-sm">
        {/* Content */}
        <div className="p-4 flex flex-col justify-between flex-1">
          <div className="flex-col">
            <div className="inline-flex items-center gap-2">
              <p className="font-inter font-semibold  group-hover:text-label-secondary transition-colors">
                {tutorial.title}
              </p>
              {getStatusBadge()}
            </div>

            <p className="text-label-secondary text-caption-regular">
              {tutorial.description.short}
            </p>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-caption-regular text-label-tertiary">
            <div className="flex items-center gap-1">
              <img
                src="/src/assets/icons/Status_Clock.svg"
                alt=""
                className="w-3.5 h-3.5"
              />
              <span>{tutorial.meta.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <img
                src={`/src/assets/icons/Status_Level_${
                  tutorial.meta.level === "Beginner"
                    ? "Beginner"
                    : tutorial.meta.level === "Intermediate"
                    ? "Inter"
                    : "Advanced"
                }.svg`}
                alt=""
                className="w-3.5 h-3.5"
              />
              <span>{tutorial.meta.level}</span>
            </div>
          </div>
        </div>

        {/* Thumbnail */}
        <div className="relative p-4">
          <img
            src={tutorial.meta.thumbnailUrl}
            alt={tutorial.title}
            className="w-36 h-36 object-cover"
          />
        </div>
      </div>
    </Link>
  );
}
