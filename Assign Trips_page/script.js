// Example function to create a driver profile
async function createDriverProfile() {
  const driverData = {
    employee_id: "EMP1234",             // required
    plate_number: "KAA 123B",           // required
    guarantor_name: "Jane Doe",         // required
    guarantor_phone_number: "+254700000000", // required
    guarantor_address: "Nairobi, Kenya",     // required
    trip_status: "AVAILABLE"            // optional: AVAILABLE | ON_TRIP | OFFLINE
  };

  try {
    const response = await fetch("https://swiftdrop-backend-8x5o.onrender.com/api/v1", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(driverData)
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const result = await response.json();
    console.log("Driver created:", result);
    // You can now update the UI or trigger a success message
  } catch (err) {
    console.error("Error creating driver:", err);
    // Show error to user if needed
  }
}



// --- Assign a driver to an order ---
async function assignDriver(orderId, driverId) {
  try {
    const response = await fetch('https://swiftdrop-backend-8x5o.onrender.com/api/v1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: orderId,
        driver_id: driverId
      })
    });

    if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
    const data = await response.json();
    console.log('Driver assigned successfully:', data);
  
  } catch (err) {
    console.error('Failed to assign driver:', err);
  }
}

// --- Update order status ---
async function updateOrderStatus(orderId, newStatus) {
  try {
    const response = await fetch('https://swiftdrop-backend-8x5o.onrender.com/api/v1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: orderId,
        status: newStatus // e.g. 'IN_TRANSIT'
      })
    });

    if (!response.ok) throw new Error(`HTTP error! ${response.status}`);
    const data = await response.json();
    console.log('Order status updated:', data);
    // Handle success UI updates here
  } catch (err) {
    console.error('Failed to update order status:', err);
  }
}

// Example usage:
assignDriver('ORDER123', 'DRIVER456');
updateOrderStatus('ORDER123', 'IN_TRANSIT');
