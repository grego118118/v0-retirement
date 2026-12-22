import Link from "next/link"

export function Group4DeferredRetirementNotice() {
  return (
    <aside aria-label="Group 4 deferred retirement" className="rounded-md border border-amber-500/60 p-3 text-sm">
      <strong>Left Group 4 service before starting benefits?</strong>{" "}
      This calculator does not ask when you left service, so it can’t determine whether deferred-retirement rules apply.
      An estimate here may use the wrong age factor for your case.{" "}
      <Link className="underline" href="/calculator/group-4/deferred">Check the separate Group 4 deferred estimator</Link>
      {" "}for qualifying pre-April 2012 Option A cases. Ask your retirement board for a personalized estimate.
      See{" "}
      <a className="underline" href="https://www.mass.gov/info-details/formulas-restrictions-and-variations">
        PERAC’s examples for members who joined before April 2, 2012
      </a>.
    </aside>
  )
}
