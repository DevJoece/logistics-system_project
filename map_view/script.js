let map;
    const markers = {};
    const riderStatus = {};

    function initMap() {
      map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 0.0236, lng: 37.9062 }, // Center of Kenya
        zoom: 6
      });

      const socket = io("https://mini-trace.onrender.com");

      const adminId = 'admin_123'
      const role = "admin"
      socket.on("connect-user", (adminId,role) => {
        console.log("✅ Connected to Socket.IO server");
      });
      
      

      socket.on("driver-location", (data) => {
        const { driverId, lat, lng, timestamp } = data;
        const pos = { lat, lng };

        if (markers[driverId]) {
          markers[driverId].setPosition(pos);
        } else {
          markers[driverId] = new google.maps.Marker({
            position: pos,
            map,
            title: driverId,
            icon: {
              url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
            }
          });
        }

        riderStatus[driverId] = true;
        updateRiderList(driverId, true);
      });

      socket.on("driver-offline", (driverId) => {
        riderStatus[driverId] = false;
        updateRiderList(driverId, false);
      });

      socket.onAny((event, ...args) => {
         console.log(`📡 Received event: ${event}, args`);
      });
    }

    function updateRiderList(driverId, isOnline) {
      let riderList = document.getElementById("riderList");
      let existingItem = document.getElementById(`rider-${driverId}`);

      if (!existingItem) {
        const li = document.createElement("li");
        li.id = `rider-${driverId}`;
        li.innerHTML = `
          <span>${driverId}</span>
          <span class="status ${isOnline ? 'online' : 'offline'}">
            ${isOnline ? 'Online' : 'Offline'}
          </span>
        `;
        li.addEventListener("click", () => {
          if (markers[driverId]) {
            map.panTo(markers[driverId].getPosition());
            map.setZoom(14);
          }
        });
        riderList.appendChild(li);
      } else {
        const statusSpan = existingItem.querySelector(".status");
        statusSpan.className = `status ${isOnline ? 'online' : 'offline'}`;
        statusSpan.textContent = isOnline ? "Online" : "Offline";
      }

    }