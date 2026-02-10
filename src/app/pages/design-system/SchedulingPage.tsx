import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { ComponentShowcase } from "../components/ComponentShowcase";
import { useState } from "react";

export default function SchedulingPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1).getDay();

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="space-y-4">
        <h1 style={{ color: 'var(--tassir-navy)' }}>Scheduling</h1>
        <p style={{ color: 'var(--tassir-text-secondary)', fontSize: '1.125rem' }}>
          Calendars, date/time pickers, and event management components.
        </p>
      </div>

      <ComponentShowcase title="Calendar" description="Month view calendar component" icon={Calendar}>
        <div className="tassir-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 style={{ color: 'var(--tassir-navy)' }}>
              {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex gap-2">
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center tassir-glass"
                style={{ color: 'var(--tassir-navy)' }}
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))}
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                className="w-10 h-10 rounded-lg flex items-center justify-center tassir-glass"
                style={{ color: 'var(--tassir-navy)' }}
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium py-2" style={{ color: 'var(--tassir-text-secondary)' }}>
                {day}
              </div>
            ))}
            
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isToday = day === new Date().getDate() && 
                            selectedDate.getMonth() === new Date().getMonth();
              return (
                <button
                  key={day}
                  className="aspect-square rounded-lg text-sm font-medium transition-all hover:shadow-md"
                  style={{
                    background: isToday ? 'var(--tassir-navy)' : 'var(--tassir-glass-bg)',
                    color: isToday ? 'white' : 'var(--tassir-text-primary)'
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Date & Time Pickers" description="Input components for date and time selection" icon={Clock}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="tassir-card p-6 space-y-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Date Picker</h3>
            <input
              type="date"
              className="w-full px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>

          <div className="tassir-card p-6 space-y-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Time Picker</h3>
            <input
              type="time"
              className="w-full px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>

          <div className="tassir-card p-6 space-y-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Date Range</h3>
            <div className="flex items-center gap-2">
              <input
                type="date"
                className="flex-1 px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
              <span style={{ color: 'var(--tassir-text-secondary)' }}>to</span>
              <input
                type="date"
                className="flex-1 px-4 py-3 rounded-lg tassir-glass"
                style={{ color: 'var(--tassir-text-primary)' }}
              />
            </div>
          </div>

          <div className="tassir-card p-6 space-y-4">
            <h3 style={{ color: 'var(--tassir-navy)' }}>Date & Time Combined</h3>
            <input
              type="datetime-local"
              className="w-full px-4 py-3 rounded-lg tassir-glass"
              style={{ color: 'var(--tassir-text-primary)' }}
            />
          </div>
        </div>
      </ComponentShowcase>

      <ComponentShowcase title="Event Schedule" description="Weekly schedule view" icon={Calendar}>
        <div className="tassir-card p-6">
          <div className="grid grid-cols-8 gap-2">
            <div className="text-right pr-2 pt-12">
              {['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'].map((time) => (
                <div key={time} className="h-16 text-xs" style={{ color: 'var(--tassir-text-secondary)' }}>
                  {time}
                </div>
              ))}
            </div>
            
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day}>
                <div className="text-center font-medium mb-2" style={{ color: 'var(--tassir-navy)' }}>
                  {day}
                </div>
                <div className="space-y-2">
                  {day === 'Wed' && (
                    <div 
                      className="p-2 rounded text-xs text-white"
                      style={{ 
                        background: 'var(--tassir-navy)',
                        height: '4rem'
                      }}
                    >
                      Team Meeting
                    </div>
                  )}
                  {day === 'Thu' && (
                    <div 
                      className="p-2 rounded text-xs text-white mt-16"
                      style={{ 
                        background: 'var(--tassir-purple)',
                        height: '3rem'
                      }}
                    >
                      AI Review
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}
