import React from "react";
import { Calendar, MapPin } from "lucide-react";

interface EventType {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image: string;
  attendeeCount?: number;
}

interface EventCardProps {
  event: EventType; // Wrap all properties inside `event`
  onClick: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  // Format date for display
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Get day and month for the badge
  const day = eventDate.getDate();
  const month = eventDate.toLocaleDateString("en-US", { month: "short" });

  return (
    <div
      className="card-glass rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer group border border-slate-200"
      onClick={onClick}
    >
      <div className="relative">
        <div className="absolute top-3 left-3 bg-white rounded-full px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm shadow-indigo-100/50">
          <span>{month}</span>
          <span className="ml-2 font-bold">{day}</span>
        </div>

        <div className="h-48 overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 to-transparent"></div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-slate-900 mb-2 hover:text-indigo-600 transition-colors">
          {event.title}
        </h3>
        <p className="text-slate-600 mb-4 line-clamp-2 text-sm">
          {event.description}
        </p>

        <div className="space-y-3">
          <div className="flex items-center text-slate-500 text-sm">
            <Calendar size={16} className="mr-2 text-indigo-500" />
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center text-slate-500 text-sm">
            <MapPin size={16} className="mr-2 text-indigo-500" />
            <span>{event.location}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="attendee-pill">
            {event.attendeeCount ? `${event.attendeeCount} attending` : "Join now"}
          </div>

          <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center transition-colors duration-200">
            View Details
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
