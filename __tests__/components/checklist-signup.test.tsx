import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ChecklistSignup } from "@/components/email/checklist-signup"
import { track } from "@vercel/analytics"
import { resetFunnelEventDedupeForTests } from "@/lib/analytics/funnel"

jest.mock("sonner", () => ({
  toast: { success: jest.fn(), error: jest.fn() },
}))

const trackMock = track as jest.Mock

describe("ChecklistSignup", () => {
  beforeEach(() => {
    trackMock.mockClear()
    resetFunnelEventDedupeForTests()
    global.fetch = jest.fn()
    delete (window as Window & { gtag?: unknown }).gtag
  })

  it("tracks email_signup with the placement source after a new signup", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ status: "confirmation_sent" }),
    })

    const user = userEvent.setup()
    render(<ChecklistSignup source="teachers" />)

    await user.type(screen.getByLabelText(/email address/i), "ada@example.com")
    await user.click(screen.getByRole("checkbox"))
    await user.click(screen.getByRole("button", { name: /email me the checklist/i }))

    await waitFor(() => {
      expect(trackMock).toHaveBeenCalledWith("email_signup", { source: "teachers" })
    })

    const [, init] = (global.fetch as jest.Mock).mock.calls[0]
    expect(JSON.parse(init.body)).toEqual({
      email: "ada@example.com",
      consent: true,
      source: "teachers",
    })
    expect(screen.getByText(/confirmation sent/i)).toBeInTheDocument()
  })

  it("does not track when the consent box is unchecked", async () => {
    const user = userEvent.setup()
    render(<ChecklistSignup source="checklist" />)
    await user.type(screen.getByLabelText(/email address/i), "ada@example.com")
    await user.click(screen.getByRole("button", { name: /email me the checklist/i }))

    expect(global.fetch).not.toHaveBeenCalled()
    expect(trackMock).not.toHaveBeenCalled()
    expect(screen.getByRole("alert")).toHaveTextContent(/check the box/i)
  })
})
