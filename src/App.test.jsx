import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders the application heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'React JS APP Build with github actions',
      }),
    ).toBeInTheDocument()
  })

  it('renders the GitHub Actions description', () => {
    render(<App />)

    expect(
      screen.getByText(
        'github action with push and workflow dispatch',
      ),
    ).toBeInTheDocument()
  })

  it('renders the heading and description in separate elements', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toBeVisible()
    expect(screen.getByText(/workflow dispatch/i).tagName).toBe('P')
  })
})
