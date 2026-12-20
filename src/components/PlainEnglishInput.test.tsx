
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import PlainEnglishInput from './PlainEnglishInput'

describe('Plain English Input Tests', () => {
  it('6. Shows an error when description is empty', () => {
    const onApply = vi.fn()

    render(<PlainEnglishInput onApply={onApply} />)

    fireEvent.click(screen.getByText('Convert to Workload'))

    expect(
      screen.getByText('Please enter your AI workload description.')
    ).toBeTruthy()

    expect(onApply).not.toHaveBeenCalled()
  })

  it('7. Extracts workload details from description', () => {
    const onApply = vi.fn()

    render(<PlainEnglishInput onApply={onApply} />)

    fireEvent.change(
      screen.getByPlaceholderText(/Example:/),
      {
        target: {
          value: 'Use Claude for 20000 requests, 1500 input tokens and 600 output tokens'
        }
      }
    )

    fireEvent.click(screen.getByText('Convert to Workload'))

    expect(onApply).toHaveBeenCalledWith(
      expect.objectContaining({
        provider: 'Anthropic',
        model: 'Claude Sonnet',
        requests: 20000,
        inputTokens: 1500,
        outputTokens: 600
      })
    )
  })
})
