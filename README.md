# Step Check

Step Check is a household desk for logging a fall. Each record stores a date, one room word, and three yes or no answers: rug secured, light working, and rail present.

The HOME_GAP job names every no. If rug and rail are no, the filing names rug and rail and stores: Fix that item or ask someone to help, and share the list with a clinician. If every answer is yes, it stores: No gap on this list.

Step Check does not compute a clinical fall-risk score and does not diagnose. Large numerals count records. The `gapEnabled` setting pauses filing without changing the answers. Staff can run jobs. Staff cannot edit roles or delete users.

There is no Redis, email delivery, checkout, file upload, or live model.

Website: https://imrandev.bd

## Features

- **Fall log.** Each fall has a date and one room word, such as hall. The word is a label so you can find the entry later.
- **Fixed home list.** Rug secured, light working, and rail present. Each answer is yes or no. The list does not grow new clinical items.
- **HOME_GAP.** The job names every no. Rug no and rail no become the words rug and rail. The filing sentence is stored with the list.
- **gapEnabled.** Administrators can pause filing. Pending jobs wait and record that the flag is off. Turning it back on lets the same answers file.
- **Calendar and CSV.** The month shows room words on the day. The CSV columns are date, room, rug, light, rail, named, and filing.
- **Roles.** Admin, staff, and household user. Staff run jobs and read the desk. They cannot edit roles or delete users.

## Setup

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run jobs
npm run dev
```

The database file is `prisma/dev.db`. `npm run jobs` processes pending HOME_GAP jobs. The same runner is the **Run pending jobs** button on the admin jobs page.

## Logins

- admin@stepcheck.test / Admin12345!
- staff@stepcheck.test / Staff12345!
- user@stepcheck.test / User12345!

## Seed

The hall fall on 1 Dec 2026 has rug no, light yes, and rail no. HOME_GAP names rug and rail. The kitchen fall on 4 Dec 2026 is all yes and files a clear list.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
