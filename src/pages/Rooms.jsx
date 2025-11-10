import React, { useState } from 'react';
import { mockRooms } from '../data/mockData';

/**
 * Rooms page component
 * Displays a grid of room cards with pricing and management options
 * Includes Edit and Update buttons with placeholder functionality
 */
const Rooms = () => {
  const [rooms, setRooms] = useState(mockRooms);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Handle edit button click
  const handleEdit = (room) => {
    setSelectedRoom(room);
    setShowEditModal(true);
  };

  // Handle update button click
  const handleUpdate = (room) => {
    setSelectedRoom(room);
    setShowUpdateModal(true);
  };

  // Get status color for room cards
  const getStatusColor = (status) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'Occupied':
        return 'bg-blue-100 text-blue-800';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Rooms Management</h1>
          <p className="mt-2 text-gray-600">
            Manage your hostel rooms, pricing, and availability
          </p>
        </div>
        <button className="btn-primary">
          + Add New Room
        </button>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="card hover:shadow-lg transition-shadow duration-200">
            {/* Room Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Room {room.roomNumber}
                </h3>
                <p className="text-gray-600">{room.type}</p>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(room.status)}`}>
                {room.status}
              </span>
            </div>

            {/* Room Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Price:</span>
                <span className="font-semibold text-lg text-primary-600">
                  ₹{room.price.toLocaleString()}/month
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Capacity:</span>
                <span className="font-medium">{room.capacity} person{room.capacity > 1 ? 's' : ''}</span>
              </div>
              <div>
                <span className="text-gray-600">Amenities:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {room.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(room)}
                className="flex-1 btn-secondary text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleUpdate(room)}
                className="flex-1 btn-primary text-sm"
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal Placeholder */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">Edit Room {selectedRoom?.roomNumber}</h3>
            <p className="text-gray-600 mb-4">
              Edit functionality would be implemented here with a form to modify room details.
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowEditModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="btn-primary"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Modal Placeholder */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">Update Room {selectedRoom?.roomNumber}</h3>
            <p className="text-gray-600 mb-4">
              Update functionality would be implemented here with options to update room status, pricing, etc.
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowUpdateModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowUpdateModal(false)}
                className="btn-primary"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rooms;
