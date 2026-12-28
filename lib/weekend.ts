function getWeekend(now: Date) {
  const day = now.getDay()
  const offset = day === 0 ? -1 : 6 - day
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset)
}

function getSunday(saturday: Date) {
  return new Date(
    saturday.getFullYear(),
    saturday.getMonth(),
    saturday.getDate() + 1
  )
}

function getUpcomingWeekends(first: Date, count: number) {
  return Array.from({ length: count }, (_, index) => {
    const saturday = new Date(
      first.getFullYear(),
      first.getMonth(),
      first.getDate() + index * 7
    )
    return { saturday, sunday: getSunday(saturday) }
  })
}

export { getSunday, getUpcomingWeekends, getWeekend }
