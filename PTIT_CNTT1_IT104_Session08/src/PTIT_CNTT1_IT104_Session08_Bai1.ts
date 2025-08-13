enum weekDays {
    Monday = "Thứ hai",
    Tuesday = "Thứ ba",
    Wednesday = "Thứ tư",
    Thursday = "Thứ năm",
    Friday = "Thứ sáu",
    Saturday = "Thứ bảy",
    Sunday = "Chủ nhật"
}

for (const day in weekDays) {
    console.log(weekDays[day as keyof typeof weekDays]);
    
}