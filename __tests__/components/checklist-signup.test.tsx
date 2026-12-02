import React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { track } from "@vercel/analytics"
import { ChecklistSignup } from "@/components/email/checklist-signup"

jest.mock("sonner", () => ({
  toast: { success: jest.fn(), error: jest.fn() },
}))

jest.mock("next/dynamic", () => (loader: () => Promise<unknown>) => {
  const Loaded = (props: Record<string, unknown>) => {
    const [Comp, setComp] = React.useState<React.ComponentType<Record<string, unknown>> | null>(null)
    React.useEffect(() => {
      let active = true
      loader().then((mod) => {
        if (!active || !mod) return
        const resolved =
          typeof mod === "function"
            ? mod
            : (mod as { default?: unknown; MaRetirementChecklist?: unknown }).default ??
              (mod as { MaRetirementChecklist?: unknown }).MaRetirementChecklist
        if (typeof resolved === "function") {
          setComp(() => resolved as React.ComponentType<Record<string, unknown>>)
        }
      })
      return () => {
        active = false
      }
    }, [])
    return Comp ? <Comp {...props} /> : null
  }
  return Loaded
})

describe("ChecklistSignup", () => {
  beforeEach(() => {
    ;(track as jest.Mock).mockClear?.()
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ emailSent: false, emailStatus: "skipped" }),
    }) as jest.Mock
  })

  it("shows the offer, consent, and unsubscribe note", () => {
    render(<ChecklistSignup source="blog" />)

    expect(
      screen.getByRole("heading", { name: /COLA & pension law alerts \+ free MA Retirement Checklist/i })
    ).toBeInTheDocument()
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
    expect(screen.getByLabelText(/Retirement group/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Target retirement year/i)).toBeInTheDocument()
    expect(screen.getByText(/By signing up you agree to receive Massachusetts COLA and pension-law alerts/i)).toBeInTheDocument()
    expect(screen.getByText(/Unsubscribe in one click/i)).toBeInTheDocument()
  })

  it("pre-selects a teacher group and tracks email_signup with the source", async () => {
    const user = userEvent.setup()
    render(<ChecklistSignup source="teachers" defaultGroup="teacher" />)

    expect(screen.getByLabelText(/Retirement group/i)).toHaveValue("teacher")
    await user.type(screen.getByLabelText("Email"), "teacher@school.edu")
    await user.selectOptions(screen.getByLabelText(/Target retirement year/i), "2031")
    await user.click(screen.getByRole("button", { name: /Send me the checklist/i }))

    expect(global.fetch).toHaveBeenCalledWith(
      "/api/newsletter/subscribe",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          email: "teacher@school.edu",
          checklist: true,
          source: "teachers",
          group: "teacher",
          retirementYear: "2031",
        }),
      })
    )
    expect(track).toHaveBeenCalledWith("email_signup", { source: "teachers" })
    expect(await screen.findByRole("heading", { name: /Which board you file with/i })).toBeInTheDocument()
    expect(screen.getByText(/Your checklist is below/i)).toBeInTheDocument()
  })
})
