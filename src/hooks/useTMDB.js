const BASE_URL = 'https://api.themoviedb.org/3'

export const GENRES = [
  { id: '', name: 'Any Genre' },
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
  { id: 16, name: 'Animation' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
]

export const DECADES = [
  { label: 'Any Era', from: '', to: '' },
  { label: '2020s', from: '2020-01-01', to: '2029-12-31' },
  { label: '2010s', from: '2010-01-01', to: '2019-12-31' },
  { label: '2000s', from: '2000-01-01', to: '2009-12-31' },
  { label: '90s', from: '1990-01-01', to: '1999-12-31' },
  { label: '80s', from: '1980-01-01', to: '1989-12-31' },
  { label: 'Classic', from: '1900-01-01', to: '1979-12-31' },
]

export async function fetchRandomMovie(apiKey, { genreId, decade, minRating }) {
  const params = new URLSearchParams({
    api_key: apiKey,
    sort_by: 'popularity.desc',
    include_adult: false,
    'vote_count.gte': 100,
    page: Math.floor(Math.random() * 20) + 1,
  })

  if (genreId) params.set('with_genres', genreId)
  if (decade.from) params.set('primary_release_date.gte', decade.from)
  if (decade.to) params.set('primary_release_date.lte', decade.to)
  if (minRating) params.set('vote_average.gte', minRating)

  const res = await fetch(`${BASE_URL}/discover/movie?${params}`)
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.status_message || 'Failed to fetch movies')
  }
  const data = await res.json()

  if (!data.results?.length) throw new Error('No movies found with these filters. Try different settings!')

  const movie = data.results[Math.floor(Math.random() * data.results.length)]

  // Fetch full details + credits
  const [detailRes, creditsRes] = await Promise.all([
    fetch(`${BASE_URL}/movie/${movie.id}?api_key=${apiKey}&append_to_response=videos`),
    fetch(`${BASE_URL}/movie/${movie.id}/credits?api_key=${apiKey}`)
  ])
  const detail = await detailRes.json()
  const credits = await creditsRes.json()

  return { ...detail, credits }
}

export async function validateApiKey(apiKey) {
  const res = await fetch(`${BASE_URL}/configuration?api_key=${apiKey}`)
  return res.ok
}
