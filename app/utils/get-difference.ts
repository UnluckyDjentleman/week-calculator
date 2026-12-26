import { DAY } from "../constants/day";
import Message from "../types/message";

export function getDifference(selectedDate: Date): Message{

    const difference: number = Date.now()-selectedDate.getTime()

    if (difference>281*DAY){
        return {
            type: "error",
            messageText: "Выбранная Вами дата превышает лимит разницы (280 дней)"
        }
    }

    return {
        type: "success",
        messageText: `${Math.floor(difference/DAY)} дней (${Math.floor(difference/(DAY*7))} недель ${Math.floor((difference/DAY)%7)} дней)`
    }
}