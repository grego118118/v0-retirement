import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ReportRecoverForm } from "@/components/report/report-recover-form"

describe("ReportRecoverForm", () => {
  beforeEach(() => {
    global.fetch = jest.fn()
  })

  test("shows the generic success message after a lookup request", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        message: "If we found a paid report for that email, we just sent your download link.",
      }),
    })

    render(<ReportRecoverForm />)
    await userEvent.type(screen.getByLabelText(/email used at checkout/i), "buyer@example.invalid")
    await userEvent.click(screen.getByRole("button", { name: /resend my report link/i }))

    expect(await screen.findByRole("status")).toHaveTextContent(
      "If we found a paid report for that email, we just sent your download link."
    )
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/report/resend",
      expect.objectContaining({ method: "POST" })
    )
  })
})
