import { TripPlan } from "../types/trips";

// frontend/app/components/TripCard.tsx
interface TripCardProps {
  trip: TripPlan;
  onEdit: (id: string) => void;
}

export default function TripCard({ trip, onEdit }: TripCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{trip.title}</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Destination</p>
          <p className="font-medium">{trip.destination}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Duration</p>
          <p className="font-medium">{trip.days} day{trip.days !== 1 ? 's' : ''}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Budget</p>
          <p className="font-medium">${trip.budget.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Created</p>
          <p className="font-medium">{new Date(trip.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <button
        onClick={() => onEdit(trip._id)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
      >
        Edit Trip
      </button>
    </div>
  );
}