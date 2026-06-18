import React from "react";
import { Event } from "../types";
import {
  X,
  Calendar,
  MapPin,
  Share2,
  Heart,
  Bookmark,
  ExternalLink,
} from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "../store";

interface EventModalProps {
  event: Event;
  onClose: () => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string) => void;
  onRegister?: (id: string) => void;
  onUnregister?: (id: string) => void;
  isRegistered?: boolean;
}

const EventModal: React.FC<EventModalProps> = ({
  event,
  onClose,
  onDelete,
  onUpdate,
  onRegister,
  onUnregister,
  isRegistered,
}) => {
  const { user } = useSelector((state: RootState) => state.auth);

  // Format date for display
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="modal-glass rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-[fadeIn_0.3s_ease-in-out] border border-white/40">
        <div className="relative">
          <div className="h-72 overflow-hidden">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>
          </div>

          <div className="absolute bottom-4 left-6 text-white">
            <h2 className="text-3xl font-bold mb-2 drop-shadow-md">
              {event.title}
            </h2>
            <div className="flex items-center text-white/90 text-sm">
              <Calendar size={16} className="mr-2" />
              <span>{formattedDate}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 text-white hover:bg-white/30 transition-colors"
          >
            <X size={24} />
          </button>

          <div className="absolute top-4 left-4 bg-indigo-600 text-white text-sm font-medium px-3 py-1 rounded-full">
            Featured Event
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[200px] bg-indigo-50 rounded-lg p-4">
              <div className="flex items-center text-gray-700 mb-2">
                <Calendar size={18} className="mr-2 text-indigo-600" />
                <span className="font-medium">Date & Time</span>
              </div>
              <p className="text-gray-600 ml-7">{formattedDate}</p>
              <p className="text-gray-600 ml-7">7:00 PM - 10:00 PM</p>
            </div>

            <div className="flex-1 min-w-[200px] bg-indigo-50 rounded-lg p-4">
              <div className="flex items-center text-gray-700 mb-2">
                <MapPin size={18} className="mr-2 text-indigo-600" />
                <span className="font-medium">Location</span>
              </div>
              <p className="text-gray-600 ml-7">{event.location}</p>
              <a
                href="#"
                className="text-indigo-600 text-sm ml-7 flex items-center mt-1 hover:text-indigo-800"
              >
                <ExternalLink size={14} className="mr-1" />
                View on map
              </a>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              About this event
            </h3>
            <p className="text-gray-600 whitespace-pre-line">
              {event.description}
            </p>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-semibold text-gray-800">Attendees</h3>
              <span className="text-sm text-gray-500">
                {(event.attendeeCount ?? event.attendees?.length ?? 0)} people attending
              </span>
            </div>

            {event.attendees && event.attendees.length > 0 ? (
              <ul className="space-y-3">
                {event.attendees.map((attendee) => (
                  <li
                    key={attendee._id ?? attendee.email}
                    className="flex items-center justify-between rounded-xl bg-gray-100 px-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{attendee.fullName}</p>
                      <p className="text-sm text-gray-500">{attendee.email}</p>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                      {attendee.role}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No attendees yet. Be the first to join!</p>
            )}
          </div>

          <div className="border-t border-gray-200 pt-6 flex flex-wrap gap-3 justify-between items-center">
            <div className="flex space-x-2">
              <button className="flex items-center justify-center p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
                <Heart
                  size={20}
                  className="text-gray-500 hover:text-red-500 transition-colors"
                />
              </button>
              <button className="flex items-center justify-center p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
                <Bookmark
                  size={20}
                  className="text-gray-500 hover:text-indigo-500 transition-colors"
                />
              </button>
              <button className="flex items-center justify-center p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
                <Share2
                  size={20}
                  className="text-gray-500 hover:text-indigo-500 transition-colors"
                />
              </button>
            </div>
            <div className="flex-1 flex justify-end items-center gap-3 flex-wrap">
              {onRegister && onUnregister && (
                isRegistered ? (
                  <button
                    onClick={() => onUnregister(event.id)}
                    className="px-4 py-2 bg-white border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    Unregister
                  </button>
                ) : (
                  <button
                    onClick={() => onRegister(event.id)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Register
                  </button>
                )
              )}
              {user?.role === "admin" && (
                <div className="flex space-x-3">
                  <button
                    onClick={() => onDelete(event?.id)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Delete
                  </button>
                  <button
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
                    onClick={() => onUpdate(event?.id)}
                  >
                    Update
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
