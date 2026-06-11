import { formatTime } from "./dateCalculationFunction";

export function disableBookingSlot(slotsId: string[], slots: any[], fromDate: Date): string[] {
    const availableSlots: string[] = [];

    for (let i = 0; i < slots.length; i++) {

        const slot = slots[i];

        if (!slotsId?.includes(slot._id)) {
           continue
        }
        
        const d = fromDate?.toISOString().split("T")[0];
        const D = new Date().toISOString().split("T")[0];

        const t = formatTime(slot.startTime)
        const t2 = formatTime(new Date().toISOString())

        if (d==D && !isTimeLess(t, t2)) {
            availableSlots.push(slot._id);
        }else if(d!==D){
            availableSlots.push(slot._id);
        }
        
        
    };

    return availableSlots;
}

function isTimeLess(time1: string, time2: string) {
    const parseTime = (time: string) => {
        const [timePart, modifier] = time.split(" ");
        let [hours, minutes] = timePart.split(":").map(Number);

        if (modifier === "PM" && hours !== 12) {
            hours += 12;
        }
        if (modifier === "AM" && hours === 12) {
            hours = 0;
        }

        return hours * 60 + minutes;
    };

    return parseTime(time1) < parseTime(time2);
}
