import { TimeSlotPicker } from "../time-slot-picker";

const mockSlots = [
  { time: "08:00", available: true },
  { time: "09:30", available: true },
  { time: "11:00", available: false },
  { time: "12:30", available: true },
  { time: "14:00", available: false },
  { time: "15:30", available: true },
  { time: "17:00", available: true },
  { time: "18:30", available: false },
  { time: "20:00", available: true },
  { time: "21:30", available: true },
];

export default function TimeSlotPickerExample() {
  return (
    <div className="p-8 max-w-3xl">
      <TimeSlotPicker
        date={new Date()}
        slots={mockSlots}
        onSelectSlot={(time) => console.log("Selected:", time)}
      />
    </div>
  );
}
