

export default function CalendarEvent({
  event,
  title,
  // continuesPrior,
  // continuesAfter,
  // isAllDay,
}) {

  return (
    <div>
      <strong>{title}</strong>
      <p>Usuario: {event.user.name}</p>
    </div>
  )
}
