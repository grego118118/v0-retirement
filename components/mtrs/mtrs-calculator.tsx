"use client"

import { ReviewInvitation } from "@/components/review-invitation"
import { EstimateFeedback } from "@/components/estimate-feedback"

import { AllowanceNotes } from "@/components/allowance-notes"
import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Calculator, GraduationCap, Info, AlertTriangle } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { calculateMTRSPension, type MTRSInput, type MTRSResult } from "@/lib/mtrs-calculations"
import { parseMTRSOptionCAge } from "@/lib/mtrs-option-c"
import { ResultsUpsellSection } from "@/components/calculator/results-email-upsell"
import { ReportMoneyBackGuarantee } from "@/components/calculator/report-money-back-guarantee"
import { teacherPercentLabel, teacherPercentPoints } from "@/lib/pension/mtrs-percent"
import { buildMTRSReportOptions } from "@/lib/pension/mtrs-report-options"
import { trackFunnelEvent } from "@/lib/analytics/funnel"
import {
  MTRS_MEMBER_CLOSER_BIRTHDAY_LABEL,
  MTRS_OPTION_C_AGE_HELP,
  MTRS_SPOUSE_BENEFICIARY_AGE_HELP,
  SPOUSE_BENEFICIARY_AGE_LABEL,
} from "@/lib/pension/beneficiary-age-copy"

type Calculation = {
  id: number
  input: MTRSInput
  result: MTRSResult
  calculatedAt: string
}

const OPTION_C_AGE_HELP = MTRS_OPTION_C_AGE_HELP

const REPORT_UNLOCK_NOTE =
  "Enter both closer-birthday ages above so checkout can start. The $39 Complete Retirement Report PDF is delivered after payment."

const MEMBER_AGE_AUTOFILL_NOTE =
  "Pre-filled from your retirement age — adjust if your closer birthday differs."

const REPORT_UNLOCK_PROMPT =
  "Enter your spouse/beneficiary's closer-birthday age above to calculate exact MTRS Option C survivor figures. Then tap Get my $39 report to start checkout."

function isValidOptionCAge(value: string): boolean {
  const age = parseMTRSOptionCAge(value)
  return Number.isInteger(age) && age >= 21 && age <= 90
}

function roundedCloserBirthdayAge(ageNum: number): string {
  return String(Math.min(90, Math.max(21, Math.round(ageNum))))
}

function scrollToAndFocus(elementId: string, block: ScrollLogicalPosition = "start") {
  const node = document.getElementById(elementId)
  if (!node) return
  node.scrollIntoView({ behavior: "smooth", block })
  if (node instanceof HTMLElement) {
    node.focus({ preventScroll: true })
  }
}

function OptionCAgeFields({
  idPrefix,
  optionCMemberAge,
  beneficiaryAge,
  onMemberAgeChange,
  onBeneficiaryAgeChange,
  helpId,
  memberAgeAutoFilled = false,
}: {
  idPrefix: string
  optionCMemberAge: string
  beneficiaryAge: string
  onMemberAgeChange: (value: string) => void
  onBeneficiaryAgeChange: (value: string) => void
  helpId: string
  memberAgeAutoFilled?: boolean
}) {
  const memberAgeValid = isValidOptionCAge(optionCMemberAge)
  const memberAgeNoteId = `${idPrefix}-option-c-member-age-autofill`

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">Option C survivor estimate</legend>
      <p className="text-sm text-muted-foreground" id={helpId}>
        {OPTION_C_AGE_HELP}{" "}
        <a className="underline" href="https://mtrs.state.ma.us/members/retirement-overview/">See MTRS guidance</a>.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-option-c-member-age`}>{MTRS_MEMBER_CLOSER_BIRTHDAY_LABEL}</Label>
          <Input
            id={`${idPrefix}-option-c-member-age`}
            type="text"
            inputMode="numeric"
            placeholder="e.g. 60"
            autoComplete="off"
            value={optionCMemberAge}
            onChange={(e) => onMemberAgeChange(e.target.value.replace(/[^\d]/g, ""))}
            aria-describedby={memberAgeAutoFilled ? `${helpId} ${memberAgeNoteId}` : helpId}
          />
          <p className="text-xs text-muted-foreground">Your own age for the Option C factor — not your spouse’s age.</p>
          {memberAgeAutoFilled && (
            <p id={memberAgeNoteId} className="text-xs text-muted-foreground">
              {MEMBER_AGE_AUTOFILL_NOTE}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={`${idPrefix}-ben-age`}>{SPOUSE_BENEFICIARY_AGE_LABEL}</Label>
            {memberAgeValid && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="h-8 min-w-0 shrink-0 px-2 text-xs"
                onClick={() => onBeneficiaryAgeChange(optionCMemberAge)}
              >
                Same age as me
              </Button>
            )}
          </div>
          <Input
            id={`${idPrefix}-ben-age`}
            type="text"
            inputMode="numeric"
            placeholder="e.g. 58"
            autoComplete="off"
            value={beneficiaryAge}
            onChange={(e) => onBeneficiaryAgeChange(e.target.value.replace(/[^\d]/g, ""))}
            aria-describedby={`${helpId} ${idPrefix}-ben-age-help`}
          />
          <p id={`${idPrefix}-ben-age-help`} className="text-xs text-muted-foreground">
            {MTRS_SPOUSE_BENEFICIARY_AGE_HELP}
          </p>
        </div>
      </div>
    </fieldset>
  )
}

export function MTRSCalculator() {
  const [age, setAge] = useState("")
  const [yearsOfService, setYearsOfService] = useState("")
  const [averageSalary, setAverageSalary] = useState("")
  const [serviceEntry, setServiceEntry] = useState("before_2012")
  const [retirementPlus, setRetirementPlus] = useState(false)
  const [option, setOption] = useState("A")
  const [optionCMemberAge, setOptionCMemberAge] = useState("")
  const [beneficiaryAge, setBeneficiaryAge] = useState("")
  const [memberAgeAutoFilled, setMemberAgeAutoFilled] = useState(false)
  const [unlockPromptVisible, setUnlockPromptVisible] = useState(false)
  const [calculation, setCalculation] = useState<Calculation | null>(null)
  const nextCalculationId = useRef(0)
  const lockedViewedForId = useRef<number | null>(null)
  const unlockedForId = useRef<number | null>(null)
  const autoFilledMemberAgeRef = useRef<string | null>(null)
  const result = calculation?.result
  const tier2Result = calculation?.input.serviceEntry === "after_2012"
  const [inputError, setInputError] = useState("")
  const successfulTeacherResult = Boolean(calculation && result?.eligible && result.annualPension > 0)
  const reportOptions = useMemo(() => {
    if (!successfulTeacherResult || !calculation || !result) return null
    return buildMTRSReportOptions({
      baseAnnualPension: result.baseAnnualPension,
      retirementAge: calculation.input.age,
      optionCMemberAge,
      beneficiaryAge,
    })
  }, [successfulTeacherResult, calculation, result, optionCMemberAge, beneficiaryAge])
  const reportLocked = successfulTeacherResult && !reportOptions
  const reportData = calculation && result && reportOptions
    ? {
        currentAge: calculation.input.age,
        plannedRetirementAge: calculation.input.age,
        retirementGroup: "GROUP_1 (MTRS Teacher)",
        serviceEntry: calculation.input.serviceEntry,
        averageSalary: calculation.input.averageSalary,
        yearsOfService: calculation.input.yearsOfService,
        projectedYearsAtRetirement: calculation.input.yearsOfService,
        basePension: result.baseAnnualPension,
        benefitFactor: result.baseFactor,
        totalBenefitPercentage: tier2Result
          ? teacherPercentPoints(result.totalPercentage)
          : Number((result.totalPercentage * 100).toFixed(2)),
        cappedAt80Percent: result.cappedAt80,
        optionCMemberAge: Number(optionCMemberAge),
        options: reportOptions,
        calculationDate: calculation.calculatedAt,
      }
    : undefined

  const edit = <T,>(setter: (value: T) => void, value: T) => {
    setter(value)
    setCalculation(null)
    setInputError("")
  }

  const updateOptionCAges = (nextMemberAge: string, nextBeneficiaryAge: string) => {
    setOptionCMemberAge(nextMemberAge)
    setBeneficiaryAge(nextBeneficiaryAge)
    setMemberAgeAutoFilled(
      Boolean(autoFilledMemberAgeRef.current) && nextMemberAge === autoFilledMemberAgeRef.current,
    )
    if (nextMemberAge && nextBeneficiaryAge) setUnlockPromptVisible(false)
    setInputError("")
    setCalculation((current) => {
      if (!current) return current
      const input: MTRSInput = {
        ...current.input,
        optionCMemberAge: nextMemberAge,
        beneficiaryAge: nextBeneficiaryAge,
      }
      if (current.input.option === "C") {
        return { ...current, input, result: calculateMTRSPension(input) }
      }
      return { ...current, input }
    })
  }

  const canSubmit = useMemo(
    () => age !== "" && yearsOfService !== "" && averageSalary !== "",
    [age, yearsOfService, averageSalary]
  )

  useEffect(() => {
    if (!calculation || !successfulTeacherResult) {
      lockedViewedForId.current = null
      unlockedForId.current = null
      return
    }
    if (reportLocked && lockedViewedForId.current !== calculation.id) {
      lockedViewedForId.current = calculation.id
      trackFunnelEvent("teacher_report_locked_viewed", { surface: "mtrs" })
    }
    if (reportOptions && unlockedForId.current !== calculation.id) {
      unlockedForId.current = calculation.id
      setUnlockPromptVisible(false)
      // Ages only make the paid report checkout-ready. This is not a purchase
      // and does not deliver the $39 PDF.
      trackFunnelEvent("teacher_report_checkout_ready", { surface: "mtrs" })
    }
  }, [calculation, successfulTeacherResult, reportLocked, reportOptions])

  const focusMissingReportAge = () => {
    const targetId = optionCMemberAge.trim() === ""
      ? "mtrs-report-option-c-member-age"
      : "mtrs-report-ben-age"
    scrollToAndFocus("complete-retirement-report")
    const field = document.getElementById(targetId)
    if (field instanceof HTMLElement) field.focus({ preventScroll: true })
  }

  const handleReportHeaderCta = () => {
    trackFunnelEvent("report_cta_clicked", { surface: "mtrs", placement: "result_header" })
    if (reportLocked) {
      focusMissingReportAge()
      return
    }
    scrollToAndFocus("complete-retirement-report")
  }

  const handleEmailHeaderCta = () => {
    trackFunnelEvent("email_cta_clicked", { surface: "mtrs", placement: "result_header" })
    scrollToAndFocus("email-my-estimate")
    const emailInput = document.getElementById("email-my-estimate-input")
    if (emailInput instanceof HTMLElement) {
      emailInput.focus({ preventScroll: true })
    }
  }

  const handleLockedCheckoutClick = () => {
    setUnlockPromptVisible(true)
    focusMissingReportAge()
    trackFunnelEvent("teacher_report_unlock_prompted", { surface: "mtrs" })
  }

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    setInputError("")
    setCalculation(null)
    setUnlockPromptVisible(false)

    const ageNum = parseFloat(age)
    const yosNum = parseFloat(yearsOfService)
    const salaryNum = parseFloat(averageSalary.replace(/[$,]/g, ""))

    if (isNaN(ageNum) || ageNum < 40 || ageNum > 80) {
      setInputError("Please enter a retirement age between 40 and 80.")
      return
    }
    if (isNaN(yosNum) || yosNum <= 0 || yosNum > 50) {
      setInputError("Please enter years of creditable service between 1 and 50.")
      return
    }
    if (isNaN(salaryNum) || salaryNum <= 0) {
      setInputError("Please enter your average salary for your membership tier.")
      return
    }

    let nextMemberAge = optionCMemberAge
    const roundedAge = roundedCloserBirthdayAge(ageNum)
    if (nextMemberAge === "" || nextMemberAge === autoFilledMemberAgeRef.current) {
      nextMemberAge = roundedAge
      autoFilledMemberAgeRef.current = roundedAge
      setOptionCMemberAge(roundedAge)
      setMemberAgeAutoFilled(true)
    } else {
      setMemberAgeAutoFilled(false)
    }

    const input: MTRSInput = {
      age: ageNum,
      yearsOfService: yosNum,
      averageSalary: salaryNum,
      serviceEntry,
      retirementPlus,
      option,
      optionCMemberAge: nextMemberAge,
      beneficiaryAge,
    }
    setCalculation({
      id: ++nextCalculationId.current,
      input,
      result: calculateMTRSPension(input),
      calculatedAt: new Date().toISOString(),
    })
  }

  return (
    <div className="space-y-8">
      <Card className="border-slate-200 dark:border-slate-700">
        <CardHeader>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-mrs-blue-600" />
            <CardTitle>MTRS Pension Estimate</CardTitle>
          </div>
          <CardDescription>
            Enter your details to estimate your Massachusetts teacher pension, including the RetirementPlus enhancement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCalculate} className="space-y-5">
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="mtrs-age">Age at retirement</Label>
                <Input
                  id="mtrs-age"
                  type="number"
                  inputMode="numeric"
                  placeholder="e.g. 60"
                  value={age}
                  onChange={(e) => edit(setAge, e.target.value)}
                  min={40}
                  max={80}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="mtrs-yos">Years of creditable service</Label>
                <p className="text-[15px] leading-snug text-slate-600 dark:text-slate-300">
                  Enter the service credit on your MTRS statement, including any decimal portion, such as 15.2 years. RetirementPlus needs 30 or more years, and at least 20 of those must be qualifying teaching membership service.
                </p>
                <Input
                  id="mtrs-yos"
                  type="number"
                  inputMode="decimal"
                  placeholder="e.g. 32.6"
                  value={yearsOfService}
                  onChange={(e) => edit(setYearsOfService, e.target.value)}
                  min={1}
                  max={50}
                  step="any"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="mtrs-salary">
                  {serviceEntry === "after_2012"
                    ? "Average of your highest 5 consecutive years"
                    : "Average of your highest 3 consecutive years"}
                </Label>
                <p className="text-[15px] leading-snug text-slate-600 dark:text-slate-300">
                  {serviceEntry === "after_2012"
                    ? "Hired on or after April 2, 2012: MTRS uses your highest 5 consecutive years of regular compensation (base pay — not overtime, bonuses, or severance)."
                    : "Hired before April 2, 2012: MTRS uses your highest 3 consecutive years of regular compensation (base pay — not overtime, bonuses, or severance)."}
                </p>
                <Input
                  id="mtrs-salary"
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 85,000"
                  value={averageSalary}
                  onChange={(e) => edit(setAverageSalary, e.target.value)}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>When did you join the retirement system?</Label>
                <Select value={serviceEntry} onValueChange={(value) => edit(setServiceEntry, value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="before_2012">Before April 2, 2012</SelectItem>
                    <SelectItem value="after_2012">On or after April 2, 2012</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Retirement option</Label>
                <Select value={option} onValueChange={(value) => edit(setOption, value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">Option A — full pension, ends at death</SelectItem>
                    <SelectItem value="B">Option B — slightly reduced; unused contributions refunded</SelectItem>
                    <SelectItem value="C">Option C — reduced; two-thirds continues to a survivor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <OptionCAgeFields
              idPrefix="mtrs"
              optionCMemberAge={optionCMemberAge}
              beneficiaryAge={beneficiaryAge}
              onMemberAgeChange={(value) => updateOptionCAges(value, beneficiaryAge)}
              onBeneficiaryAgeChange={(value) => updateOptionCAges(optionCMemberAge, value)}
              helpId="mtrs-option-c-age-help"
              memberAgeAutoFilled={memberAgeAutoFilled}
            />

            <div className="flex items-start gap-3 rounded-lg border border-slate-200 dark:border-slate-700 p-3">
              <Switch
                id="mtrs-rplus"
                checked={retirementPlus}
                onCheckedChange={(checked) => edit(setRetirementPlus, checked)}
                aria-describedby="mtrs-rplus-help"
              />
              <div>
                <Label htmlFor="mtrs-rplus" className="cursor-pointer">I qualify for RetirementPlus</Label>
                <p id="mtrs-rplus-help" className="text-[15px] leading-snug text-slate-600 dark:text-slate-300 mt-0.5">
                  Leave this off if you’re unsure. Turn it on only if you participate and expect to meet the
                  requirements at retirement: 30 years of creditable service, including 20 years of qualifying
                  teaching membership service with MTRS or Boston, and five years of RetirementPlus contributions
                  at 11% or the required accelerated payments. The bonus adds 2% for each full year past 24 for
                  Tier 1 or past 23 for Tier 2.{" "}
                  <a href="https://mtrs.state.ma.us/service/retirementplus/" className="underline">
                    Check MTRS eligibility and transfer rules
                  </a>.
                </p>
              </div>
            </div>

            {inputError && (
              <Alert className="border-red-200 bg-red-50 text-red-800 dark:bg-red-900/20 dark:border-red-900/40 dark:text-red-300">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{inputError}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={!canSubmit}
              className="w-full sm:w-auto bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-400 hover:to-mrs-gold-500 text-white font-bold"
            >
              <Calculator className="mr-2 h-5 w-5" />
              Calculate My Teacher Pension
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && !result.eligible && (
        <Alert className="border-orange-200 bg-orange-50 text-orange-800 dark:bg-orange-900/20 dark:border-orange-900/40 dark:text-orange-300">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{result.eligibilityMessage}</AlertDescription>
        </Alert>
      )}

      {result?.eligible && result.annualPension === 0 && result.optionWarning && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{result.optionWarning}</AlertDescription>
        </Alert>
      )}

      {calculation && result?.eligible && result.annualPension > 0 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 py-8 text-center">
            <h2 className="text-lg font-semibold tracking-wide uppercase text-slate-600 dark:text-slate-300 mb-3">
              Your estimate
            </h2>
            <p className="text-4xl sm:text-5xl font-bold text-mrs-navy-900 dark:text-white">
              About {formatCurrency(result.monthlyPension)} per month
            </p>
            <p className="mt-3 text-lg text-slate-700 dark:text-slate-200">
              ({formatCurrency(result.annualPension)} per year), before taxes and COLA
            </p>
            <p className="mt-2 text-[15px] text-slate-600 dark:text-slate-300">{result.optionDescription}</p>
            <div className="mt-5 flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:items-center">
              <Button
                type="button"
                onClick={handleReportHeaderCta}
                className="bg-gradient-to-r from-mrs-gold-500 to-mrs-gold-600 hover:from-mrs-gold-400 hover:to-mrs-gold-500 text-white font-bold"
              >
                Get $39 Options A/B/C PDF
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleEmailHeaderCta}
              >
                Email My Estimate
              </Button>
            </div>
            <ReportMoneyBackGuarantee className="mt-3" />
            <AllowanceNotes
              age={calculation.input.age}
              years={calculation.input.yearsOfService}
              group="GROUP_1"
              entry={calculation.input.serviceEntry}
              option={calculation.input.option}
              annual={result.annualPension}
            />
            <EstimateFeedback />
            <ReviewInvitation />
            {result.retirementPlusApplied && (
              <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                RetirementPlus also requires at least 20 years as a teacher; this estimate assumes you meet it; confirm with MTRS.
              </p>
            )}
          </div>

          {result.survivorAnnualPension > 0 && (
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-violet-600 h-2" />
              <CardContent className="pt-6">
                <h3 className="text-lg font-medium text-center mb-3">Survivor Benefit (Option C)</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Annual</p>
                    <p className="text-xl font-semibold text-purple-600 dark:text-purple-400">
                      {formatCurrency(result.survivorAnnualPension)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly</p>
                    <p className="text-xl font-semibold text-purple-600 dark:text-purple-400">
                      {formatCurrency(result.survivorMonthlyPension)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Calculation breakdown */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Info className="h-4 w-4" /> How this was calculated
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Base benefit (factor {teacherPercentLabel(result.baseFactor, 2)} × {tier2Result ? `${result.serviceYearsCounted} years` : "years of service"})
                  </span>
                  <span className="font-medium">
                    {tier2Result ? teacherPercentLabel(result.basePercentage) : (result.basePercentage * 100).toFixed(1) + "%"}
                  </span>
                </div>
                {result.retirementPlusApplied && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">RetirementPlus bonus (2% × full years over {result.retirementPlusThresholdYears})</span>
                    <span className="font-medium text-green-600">+{(result.retirementPlusPercentage * 100).toFixed(0)}%</span>
                  </div>
                )}
                <div className="flex justify-between border-t pt-2">
                  <span className="text-muted-foreground">
                    Total percentage of salary{result.cappedAt80 && (
                      <Badge variant="outline" className="ml-2 text-xs">capped at 80%</Badge>
                    )}
                  </span>
                  <span className="font-bold">
                    {tier2Result ? teacherPercentLabel(result.totalPercentage) : (result.totalPercentage * 100).toFixed(1) + "%"}
                  </span>
                </div>
              </div>
              {result.usedTier2ThirtyYearTable && (
                <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 mt-4">
                  This estimate uses the full Tier 2 age factor for at least 30 years of service.
                  {result.retirementPlusApplied && " RetirementPlus adds 2% for each full year over 23, subject to the 80% cap."}
                  {" "}The MTRS chart and online estimator show fewer decimal places, so their estimates can differ slightly. Confirm your benefit with MTRS.
                </p>
              )}
              {result.optionWarning && (
                <p className="text-[15px] text-orange-800 dark:text-orange-200 mt-3">{result.optionWarning}</p>
              )}
            </CardContent>
          </Card>

          {/* Email capture + report upsell (shared with the state calculator) */}
          <ResultsUpsellSection
            key={calculation.id}
            surface="mtrs"
            data={{
              annualPension: result.annualPension,
              monthlyPension: result.monthlyPension,
              averageSalary: calculation.input.averageSalary,
              group: "MTRS (Teacher)",
              age: calculation.input.age,
              yearsOfService: calculation.input.yearsOfService,
              selectedOption: result.optionDescription,
            }}
            reportData={reportData}
            showReportOffer
            checkoutDisabled={reportLocked}
            onLockedCheckoutClick={handleLockedCheckoutClick}
            lockContent={reportLocked ? (
              <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <OptionCAgeFields
                  idPrefix="mtrs-report"
                  optionCMemberAge={optionCMemberAge}
                  beneficiaryAge={beneficiaryAge}
                  onMemberAgeChange={(value) => updateOptionCAges(value, beneficiaryAge)}
                  onBeneficiaryAgeChange={(value) => updateOptionCAges(optionCMemberAge, value)}
                  helpId="mtrs-report-option-c-age-help"
                  memberAgeAutoFilled={memberAgeAutoFilled}
                />
                <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">
                  {REPORT_UNLOCK_NOTE}
                </p>
                {unlockPromptVisible && (
                  <p role="status" className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {REPORT_UNLOCK_PROMPT}
                  </p>
                )}
              </div>
            ) : undefined}
          />
        </div>
      )}
    </div>
  )
}
