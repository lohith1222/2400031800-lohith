import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  // Predefined events array
  const events = [
    { date: "2025-10-05", title: "Meeting with Team", description: "Project discussion and review" },
    { date: "2025-10-12", title: "Workshop", description: "Attending React workshop" },
    { date: "2025-10-16", title: "Assignment Due", description: "Submit React mini project" },
    { date: "2025-10-22", title: "Hackathon", description: "Participating in 24-hour coding challenge" },
  ];

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDateClick = (day) => {
    const selected = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(selected);
  };

  const getEventsForDate = (date) => {
    return events.filter((event) => event.date === date);
  };

  const eventList = getEventsForDate(selectedDate);

  return (
    <div className="calendar-container">
      <h2>Interactive Calendar with Event Display</h2>
      <div className="calendar">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const hasEvent = events.some((event) => event.date === dateStr);

          return (
            <div
              key={day}
              className={`day ${selectedDate === dateStr ? "selected" : ""} ${hasEvent ? "has-event" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </div>
          );
        })}
      </div>

      {selectedDate && (
        <div className="event-details">
          <h3>Events on {selectedDate}</h3>
          {eventList.length > 0 ? (
            eventList.map((event, index) => (
              <div key={index} className="event-card">
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events for this date.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
