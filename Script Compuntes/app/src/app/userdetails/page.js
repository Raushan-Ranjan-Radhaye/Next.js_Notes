"use client"
import React, { useState, useEffect } from 'react'

function UserDetails() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(!navigator.geolocation ? "Geolocation is not supported by this browser." : null);

  useEffect(() => {
    if (!navigator.geolocation || error) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (err) => {
        setError(err.message);
      }
    );
  }, [error]);

  return (
    <div>
      <h1>User Location</h1>
      {location ? (
        <div>
          <p>Latitude: {location.latitude}</p>
          <p>Longitude: {location.longitude}</p>
        </div>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <p>Loading location...</p>
      )}
    </div>
  )
}

export default UserDetails
