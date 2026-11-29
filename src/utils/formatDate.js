// The API sends dates as YYYY-MM-DD; build the date from its parts so the timezone never shifts the day
export const formatDate = (isoDate) => {
    if (!isoDate) {
        return null
    }
    const [year, month, day] = isoDate.split('-').map(Number)
    return new Date(year, month - 1, day).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

// YYYY-MM-DD in the user's timezone; toISOString() would give the UTC day, which is tomorrow at night in the Americas
export const toLocalISODate = (date = new Date()) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}
