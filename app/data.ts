export type EventItem = { month: string; day: string; title: string; detail: string; time: string }
export type Sermon = { date: string; title: string; passage: string; speaker: string; series?: string; url?: string }
export type Ministry = { name: string; blurb: string }
export type Leader = { role: string; name: string }
export type Faq = { q: string; a: string }
export type Slot = { day: string; time: string; title: string; place: string }

export const events: EventItem[] = [
  { month: 'Nov', day: '22', title: 'Youth Fellowship Day', time: 'After the main service', detail: 'Games, testimonies and a message for teens and young adults. Church compound.' },
  { month: 'Nov', day: '25', title: 'Women’s Fellowship', time: 'Wednesday, 2:00 PM', detail: 'Bible study, prayer and a time of sharing. All women are welcome.' },
  { month: 'Nov', day: '29', title: 'Men’s Breakfast', time: 'Saturday, 7:30 AM', detail: 'Breakfast, a short devotion and a talk on fatherhood and faith.' },
  { month: 'Dec', day: '06', title: 'Choir Thanksgiving Concert', time: 'Saturday, 3:00 PM', detail: 'An afternoon of worship by our choirs and guest groups. Free entry.' },
  { month: 'Dec', day: '14', title: 'Sunday School Graduation', time: 'Sunday, 9:00 AM', detail: 'Celebrating our children as they move up to their next class.' },
  { month: 'Dec', day: '24', title: 'Christmas Carols Night', time: 'Evening, 6:30 PM', detail: 'Carols, a nativity play and refreshments in the main sanctuary.' },
]

export const sermons: Sermon[] = [
  { date: 'Nov 15', title: 'Walking by Faith', passage: 'Hebrews 11', speaker: 'Pastor (name)', series: 'Faith that Endures' },
  { date: 'Nov 8', title: 'Love One Another', passage: '1 John 3:11-24', speaker: 'Elder (name)', series: 'Living in the Light' },
  { date: 'Nov 1', title: 'The Good Shepherd', passage: 'John 10:1-18', speaker: 'Pastor (name)', series: 'Living in the Light' },
  { date: 'Oct 25', title: 'Prayer that Moves Mountains', passage: 'Mark 11:22-25', speaker: 'Guest speaker', series: 'Faith that Endures' },
  { date: 'Oct 18', title: 'Serving with Joy', passage: 'Romans 12:1-13', speaker: 'Pastor (name)' },
]

export const ministries: Ministry[] = [
  { name: 'Sunday School', blurb: 'Bible stories, songs and games for children, taught by trained volunteers.' },
  { name: 'Youth Ministry', blurb: 'Fellowship, mentorship and discipleship for teens and young adults.' },
  { name: 'Women’s Fellowship', blurb: 'Prayer, Bible study and support for women of all ages.' },
  { name: 'Men’s Fellowship', blurb: 'Brothers growing in faith, family leadership and service.' },
  { name: 'Choir and Worship', blurb: 'Leading the church in praise through song and instruments.' },
  { name: 'Prayer Team', blurb: 'Interceding for the church, the sick and our community.' },
  { name: 'Evangelism and Outreach', blurb: 'Sharing the gospel and visiting homes, schools and hospitals.' },
  { name: 'Compassion Ministry', blurb: 'Helping widows, orphans and families facing hardship.' },
]

export const leaders: Leader[] = [
  { role: 'Senior Pastor', name: 'Name to be added' },
  { role: 'Assistant Pastor', name: 'Name to be added' },
  { role: 'Church Chairperson', name: 'Name to be added' },
  { role: 'Church Secretary', name: 'Name to be added' },
  { role: 'Treasurer', name: 'Name to be added' },
  { role: 'Youth Leader', name: 'Name to be added' },
]

export const beliefs: string[] = [
  'The Bible is God’s inspired Word and our final authority for faith and life.',
  'There is one God, eternally existing as Father, Son and Holy Spirit.',
  'Jesus Christ is fully God and fully man, who died for our sins and rose again.',
  'Salvation is a gift of God’s grace, received by faith in Jesus Christ alone.',
  'The Holy Spirit lives in every believer, giving power to live a holy life.',
  'The church is the body of Christ, called to worship, fellowship and mission.',
  'Jesus Christ will return in glory to judge the living and the dead.',
]

export const weekly: Slot[] = [
  { day: 'Sunday', time: '8:00 AM', title: 'Sunday School', place: 'Classrooms' },
  { day: 'Sunday', time: '9:00 AM', title: 'Main Worship Service', place: 'Main sanctuary' },
  { day: 'Wednesday', time: '5:30 PM', title: 'Midweek Prayer', place: 'Main sanctuary' },
  { day: 'Friday', time: '6:00 PM', title: 'Youth Fellowship', place: 'Church hall' },
  { day: 'Saturday', time: '8:00 AM', title: 'Choir Practice', place: 'Church hall' },
]

export const faqs: Faq[] = [
  { q: 'What time should I arrive?', a: 'Worship starts at 9:00 AM. Arriving ten to fifteen minutes early gives you time to be welcomed and find a seat.' },
  { q: 'What should I wear?', a: 'Come as you are. Most people dress neatly, but nobody will mind what you wear.' },
  { q: 'What about my children?', a: 'Children are welcome. Sunday school runs at 8:00 AM for ages 3 to 12, and a teacher will help you find the right class.' },
  { q: 'What language is the service in?', a: 'Services are in Swahili and English, with Kalenjin used where needed. Add or change this to match your church.' },
  { q: 'How long is the service?', a: 'About two hours, including worship, the offering, the message and announcements.' },
]

export const initialPrayers: string[] = [
  'Pray for the sick in our fellowship.',
  'Pray for students sitting national exams.',
  'Pray for rain and good harvests for our farmers.',
]
