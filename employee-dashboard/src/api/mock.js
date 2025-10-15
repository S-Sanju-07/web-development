import { addDays, formatISO, startOfWeek, subDays } from 'date-fns'

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

export async function mockGet(path) {
  // Simulate network
  await delay(400)

  if (path.startsWith('/profile')) {
    return {
      name: 'Alex Johnson',
      role: 'Senior Software Engineer',
      email: 'alex.johnson@example.com',
      avatarUrl: 'https://i.pravatar.cc/160?img=3',
    }
  }

  if (path.startsWith('/salary/slips')) {
    const today = new Date()
    const slips = Array.from({ length: 6 }).map((_, i) => {
      const d = subDays(today, i * 30)
      return {
        id: i + 1,
        date: d.toISOString(),
        amount: 6500 + (i % 3) * 100,
        downloadUrl: `data:text/plain;charset=utf-8,Salary%20Slip%20${i + 1}%20-%20${d.toISOString()}`,
      }
    })
    return slips
  }

  if (path.startsWith('/loans')) {
    return [
      { id: 1, type: 'Home Loan', amount: 120000, status: 'Active', emi: 1200 },
      { id: 2, type: 'Car Loan', amount: 25000, status: 'Closed', emi: 450 },
    ]
  }

  if (path.startsWith('/timesheet')) {
    const url = new URL('http://local' + path)
    const range = url.searchParams.get('range') || 'daily'
    const today = new Date()

    if (range === 'weekly') {
      const start = startOfWeek(today, { weekStartsOn: 1 })
      return Array.from({ length: 4 }).map((_, i) => {
        const weekStart = subDays(start, i * 7)
        const weekEnd = addDays(weekStart, 6)
        return {
          weekStart: formatISO(weekStart, { representation: 'date' }),
          weekEnd: formatISO(weekEnd, { representation: 'date' }),
          hours: 36 + (i % 3) * 2,
        }
      })
    }

    // daily
    return Array.from({ length: 7 }).map((_, i) => {
      const d = subDays(today, i)
      return {
        date: formatISO(d, { representation: 'date' }),
        hours: 6 + (i % 4),
      }
    })
  }

  if (path.startsWith('/leave')) {
    const today = new Date()
    const leaveDates = [
      subDays(today, 10),
      subDays(today, 3),
      addDays(today, 5),
      addDays(today, 18),
    ].map((d) => formatISO(d, { representation: 'date' }))

    return {
      leaveBalance: { casual: 5, sick: 6, earned: 12 },
      leaveDates,
    }
  }

  // default empty
  return null
}
