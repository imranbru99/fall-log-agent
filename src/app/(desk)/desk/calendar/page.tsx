import Link from "next/link";
import { PageHeader } from "@/components/bits";
import { requireUser } from "@/lib/auth";
import { dayKey, roomLabel } from "@/lib/format";
import { WEEKDAYS, buildCalendar, monthLabel, monthParam, parseMonth, shiftMonth } from "@/lib/month";
import { visibleFalls } from "@/lib/records";

export const metadata = { title: "Calendar" };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const user = await requireUser();
  const sp = await searchParams;
  const { year, month } = parseMonth(sp.month);
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const cells = buildCalendar(year, month);
  const falls = await visibleFalls(user);
  const byDay = new Map<string, typeof falls>();
  for (const fall of falls) {
    const key = dayKey(fall.occurredOn);
    const list = byDay.get(key) ?? [];
    list.push(fall);
    byDay.set(key, list);
  }
  return (
    <>
      <PageHeader
        kicker="Calendar"
        title={monthLabel(year, month)}
        lede="Day numerals are dates. Room words mark a fall. Nothing on this grid is a fall-risk score."
      />
      <div className="cluster">
        <Link className="btn btn-ghost" href={`/desk/calendar?month=${monthParam(prev.year, prev.month)}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/desk/calendar?month=${monthParam(next.year, next.month)}`}>
          Next
        </Link>
      </div>
      <div className="calendar">
        {WEEKDAYS.map((day) => (
          <div className="dow" key={day}>
            {day}
          </div>
        ))}
        {cells.map((cell) => (
          <div className={cell.day ? "day" : "day muted"} key={cell.key}>
            {cell.day ? <p className="numeral">{cell.day}</p> : null}
            {byDay.get(cell.key)?.map((fall) => (
              <Link key={fall.id} href={`/desk/falls/${fall.id}`}>
                {roomLabel(fall.room)}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
