import { CSV_HEADER } from "@/lib/constants";
import { csvRow } from "@/lib/csv";
import { dayKey, yesNo } from "@/lib/format";

type CsvFall = {
  occurredOn: Date;
  room: string;
  rugSecured: boolean;
  lightWorking: boolean;
  railPresent: boolean;
  gap: { named: string; filing: string; filed: boolean } | null;
};

export function fallsToCsv(falls: CsvFall[]) {
  const rows = falls.map((fall) =>
    csvRow([
      dayKey(fall.occurredOn),
      fall.room,
      yesNo(fall.rugSecured),
      yesNo(fall.lightWorking),
      yesNo(fall.railPresent),
      fall.gap?.named ?? "",
      fall.gap?.filed ? fall.gap.filing : "",
    ]),
  );
  return `${CSV_HEADER}\n${rows.join("\n")}${rows.length ? "\n" : ""}`;
}
