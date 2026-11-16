export type EventItem = { month: string; day: string; title: string; detail: string }
export type Sermon = { date: string; title: string; passage: string }

export const events: EventItem[] = [
  { month: 'Nov', day: '22', title: 'Youth Fellowship Day', detail: 'Sunday after service, church compound' },
  { month: 'Nov', day: '25', title: 'Women’s Fellowship', detail: 'Wednesday, 2:00 PM' },
  { month: 'Dec', day: '06', title: 'Choir Thanksgiving Concert', detail: 'Saturday, 3:00 PM' },
  { month: 'Dec', day: '24', title: 'Christmas Carols Night', detail: 'Evening, main sanctuary' },
]

export const sermons: Sermon[] = [
  { date: 'Nov 15', title: 'Walking by Faith', passage: 'Hebrews 11' },
  { date: 'Nov 8', title: 'Love One Another', passage: '1 John, part 3' },
  { date: 'Nov 1', title: 'The Good Shepherd', passage: 'John 10:1-18' },
]

export const initialPrayers: string[] = [
  'Pray for the sick in our fellowship.',
  'Pray for students sitting national exams.',
]
