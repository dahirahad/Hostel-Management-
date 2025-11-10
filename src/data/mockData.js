// Mock data for the hostel owner dashboard
export const mockRooms = [
  {
    id: 1,
    roomNumber: "101",
    type: "Single",
    price: 15000,
    status: "Occupied",
    capacity: 1,
    amenities: ["WiFi", "AC", "Private Bathroom"]
  },
  {
    id: 2,
    roomNumber: "102",
    type: "Double",
    price: 25000,
    status: "Available",
    capacity: 2,
    amenities: ["WiFi", "AC", "Shared Bathroom"]
  },
  {
    id: 3,
    roomNumber: "103",
    type: "Triple",
    price: 35000,
    status: "Maintenance",
    capacity: 3,
    amenities: ["WiFi", "AC", "Private Bathroom", "Balcony"]
  },
  {
    id: 4,
    roomNumber: "201",
    type: "Single",
    price: 12000,
    status: "Available",
    capacity: 1,
    amenities: ["WiFi", "Fan"]
  },
  {
    id: 5,
    roomNumber: "202",
    type: "Double",
    price: 22000,
    status: "Occupied",
    capacity: 2,
    amenities: ["WiFi", "AC", "Private Bathroom"]
  }
];

export const mockStudents = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1234567890",
    roomNumber: "101",
    status: "Active",
    joinDate: "2024-01-15",
    course: "Computer Science"
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+1234567891",
    roomNumber: "202",
    status: "Active",
    joinDate: "2024-02-01",
    course: "Engineering"
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@email.com",
    phone: "+1234567892",
    roomNumber: "102",
    status: "Non-Active",
    joinDate: "2023-12-10",
    course: "Business"
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    phone: "+1234567893",
    roomNumber: "201",
    status: "Active",
    joinDate: "2024-01-20",
    course: "Medicine"
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.brown@email.com",
    phone: "+1234567894",
    roomNumber: "103",
    status: "Non-Active",
    joinDate: "2023-11-05",
    course: "Law"
  }
];

export const mockNotifications = [
  {
    id: 1,
    message: "New booking request from John Doe for Room 101",
    date: "2024-03-15T10:30:00Z",
    isRead: false,
    type: "booking"
  },
  {
    id: 2,
    message: "Maintenance completed for Room 103",
    date: "2024-03-14T15:45:00Z",
    isRead: true,
    type: "maintenance"
  },
  {
    id: 3,
    message: "Payment received from Jane Smith for March rent",
    date: "2024-03-14T09:15:00Z",
    isRead: true,
    type: "payment"
  },
  {
    id: 4,
    message: "Room 201 is now available for booking",
    date: "2024-03-13T14:20:00Z",
    isRead: false,
    type: "availability"
  },
  {
    id: 5,
    message: "New review received from Mike Johnson",
    date: "2024-03-12T16:30:00Z",
    isRead: false,
    type: "review"
  }
];

export const mockReviews = [
  {
    id: 1,
    studentName: "John Doe",
    rating: 5,
    comment: "Excellent hostel with great facilities and friendly staff. Highly recommended!",
    date: "2024-03-10",
    roomNumber: "101"
  },
  {
    id: 2,
    studentName: "Jane Smith",
    rating: 4,
    comment: "Good location and clean rooms. WiFi could be better but overall satisfied.",
    date: "2024-03-08",
    roomNumber: "202"
  },
  {
    id: 3,
    studentName: "Mike Johnson",
    rating: 3,
    comment: "Average experience. Room was clean but maintenance issues were not addressed quickly.",
    date: "2024-03-05",
    roomNumber: "102"
  },
  {
    id: 4,
    studentName: "Sarah Wilson",
    rating: 5,
    comment: "Amazing hostel! Great value for money and very helpful management.",
    date: "2024-03-03",
    roomNumber: "201"
  },
  {
    id: 5,
    studentName: "David Brown",
    rating: 2,
    comment: "Not satisfied with the service. Room was not cleaned properly and staff was unresponsive.",
    date: "2024-02-28",
    roomNumber: "103"
  }
];

export const mockRequests = [
  {
    id: 1,
    studentName: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+1234567895",
    requestedRoom: "201",
    moveInDate: "2024-03-20",
    duration: "6 months",
    status: "pending",
    message: "Looking for a single room with AC. Please let me know if available."
  },
  {
    id: 2,
    studentName: "Bob Wilson",
    email: "bob.wilson@email.com",
    phone: "+1234567896",
    requestedRoom: "102",
    moveInDate: "2024-03-25",
    duration: "1 year",
    status: "pending",
    message: "Interested in the double room. Can I visit this weekend?"
  },
  {
    id: 3,
    studentName: "Carol Davis",
    email: "carol.davis@email.com",
    phone: "+1234567897",
    requestedRoom: "103",
    moveInDate: "2024-04-01",
    duration: "8 months",
    status: "pending",
    message: "Need a room for my final year. Budget is flexible."
  }
];
